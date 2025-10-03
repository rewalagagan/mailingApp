import { type NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import path from "path";
import fs from "fs";
import { findEmailLogByHrEmail, createEmailLog } from "@/lib/dao/emailLogDao";

// Email template function
function generateEmailTemplate(data: {
  hrName?: string;
  companyName: string;
  jobRole: string;
  jobId?: string;
}) {
  const greeting = data.hrName ? `Dear ${data.hrName}` : "Dear Hiring Manager";

  return {
    subject: `Application for ${data.jobRole}${
      data.jobId ? ` – Job ID: ${data.jobId}` : ""
    }`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <p>${greeting},</p>

        <p>
        I am reaching out to express my interest in the <strong>${data.jobRole}</strong> position at <strong>${data.companyName}</strong>. 
        I am a Full Stack Developer with over 2.5 years of experience, having worked on enterprise projects at Zycus Infotech using the MEAN stack (Angular, Node.js, MongoDB) and previously built applications with the MERN stack (React.js, Node.js, MongoDB) while mentoring at Newton School. 
        I am proficient in frontend and backend development, with strong foundations in data structures, algorithms, system design, and scalable architectures. 
        I have also leveraged AI-powered coding assistants and LLM tools to enhance productivity and accelerate development. 
        </p>

        <p><strong>Professional Highlights:</strong></p>
        <ul>
          <li>Delivered enterprise-grade applications at Zycus Infotech, including Supplier Compliance & Monitoring and Bill of Materials systems.</li>
          <li>Frontend expertise: Angular (RxJS, NgRx, PWA, Micro Frontends), React.js (Hooks, Redux, Context API), Material-UI.</li>
          <li>Backend & architecture: Node.js, Express.js, REST APIs, JWT/OAuth2, microservices, AWS integration.</li>
          <li>Optimized data pipelines, large dataset handling, and real-time application performance.</li>
          <li>DevOps, cloud deployment, CI/CD automation, testing (Jest, Jasmine, Cypress).</li>
        </ul>

        <p>
        I am passionate about building high-performance web solutions and would be excited to contribute to <strong>${data.companyName}</strong>’s 
        engineering team, applying my full-stack expertise along with AI-assisted development skills to create efficient, scalable solutions.
        </p>

        <p>Please find my resume attached. I would be glad to connect and discuss further.</p>

        <p>Best regards,<br>
        <strong>Gagan Rewala</strong><br>
        📍 Jaipur, Rajasthan, India<br>
        📞 +91 8824541813<br>
        ✉️ rewalagagan@gmail.com<br>
        🔗 <a href="https://github.com/rewalagagan">GitHub</a> | 
        <a href="https://www.linkedin.com/in/gaganrewala/">LinkedIn</a> | 
        <a href="https://leetcode.com/rewalagagan">LeetCode</a>
        </p>
      </div>
    `,
  };
}


// Save email log function
async function saveEmailLog(data: any) {
  const logEntry = {
    ...data,
    timestamp: new Date().toISOString(),
    status: "sent",
  };

  try {
    const logsPath = path.join(process.cwd(), "email-logs.json");
    let logs = [];

    if (fs.existsSync(logsPath)) {
      const existingLogs = fs.readFileSync(logsPath, "utf8");
      logs = JSON.parse(existingLogs);
    }

    logs.push(logEntry);
    fs.writeFileSync(logsPath, JSON.stringify(logs, null, 2));
  } catch (error) {
    console.error("Failed to save email log:", error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { hrEmail, hrName, companyName, jobRole } = body;

    console.log("[v0] Email API called with data:", {
      hrEmail,
      hrName,
      companyName,
      jobRole,
    });
    console.log("[v0] Environment variables check:", {
      hasGmailUser: !!process.env.GMAIL_USER,
      hasGmailPassword: !!process.env.GMAIL_APP_PASSWORD,
      gmailUser: process.env.GMAIL_USER
        ? process.env.GMAIL_USER.substring(0, 5) + "..."
        : "NOT SET",
    });

    // Validate required fields
    if (!hrEmail || !companyName || !jobRole) {
      console.log("[v0] Missing required fields");
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.log("[v0] Missing Gmail credentials in environment variables");
      return NextResponse.json(
        {
          error:
            "Gmail credentials not configured. Please set GMAIL_USER and GMAIL_APP_PASSWORD environment variables.",
        },
        { status: 500 }
      );
    }

    // Check duplicate submission by hrEmail
    const existing = await findEmailLogByHrEmail(hrEmail);
    if (existing) {
      return NextResponse.json(
        {
          error: "ALREADY_SENT",
          message: "Email already sent to this address",
        },
        { status: 409 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    console.log("[v0] Testing Gmail connection...");
    try {
      await transporter.verify();
      console.log("[v0] Gmail connection successful");
    } catch (verifyError) {
      console.log("[v0] Gmail connection failed:", verifyError);
      return NextResponse.json(
        {
          error:
            "Gmail authentication failed. Please check your credentials and app password.",
        },
        { status: 500 }
      );
    }

    // Generate email content
    const emailTemplate = generateEmailTemplate({
      hrName,
      companyName,
      jobRole,
    });

    // Check if resume exists
    const resumePath = path.join(
      process.cwd(),
      "public",
      "yourResumeName.pdf"
    );
    const attachments = [];

    if (fs.existsSync(resumePath)) {
      attachments.push({
        filename: "yourResumeName.pdf",
        path: resumePath,
      });
      console.log("[v0] Resume found and will be attached");
    } else {
      console.log("[v0] Resume not found at:", resumePath);
    }

    // Email options
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: hrEmail,
      subject: emailTemplate.subject,
      html: emailTemplate.html,
      attachments,
    };

    console.log("[v0] Sending email to:", hrEmail);

    // Send email
    await transporter.sendMail(mailOptions);

    console.log("[v0] Email sent successfully");

    // Save persistent log in MongoDB
    await createEmailLog({
      hrEmail,
      hrName,
      companyName,
      jobRole,
      status: "sent",
    });

    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error) {
    console.error("[v0] Email sending error:", error);
    // Attempt to record failure if hrEmail present in body
    try {
      const body = await request.json().catch(() => ({} as any));
      if (body?.hrEmail && body?.companyName && body?.jobRole) {
        await createEmailLog({
          hrEmail: body.hrEmail,
          hrName: body.hrName,
          companyName: body.companyName,
          jobRole: body.jobRole,
          status: "failed",
        });
      }
    } catch (_) {}
    return NextResponse.json(
      {
        error: `Failed to send email: ${
          error instanceof Error ? error.message : "Unknown error"
        }`,
      },
      { status: 500 }
    );
  }
}
