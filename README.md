# ColdMailer - Automated Cold Email Generator

A full-stack web application that automates the process of sending professional cold emails for job applications with resume attachments.

## Features

- **Simple Web Form**: Enter HR email, name (optional), company name, and job role
- **Automated Email Generation**: Uses a professional template with personalized content
- **Resume Attachment**: Automatically attaches your resume (GaganRewala_Resume.pdf) to emails
- **Email History**: Track all sent emails with timestamps and details
- **Gmail SMTP Integration**: Secure email sending using Gmail with App Password
- **Responsive Design**: Clean, minimal UI built with TailwindCSS and shadcn/ui

## Tech Stack

- **Frontend**: Next.js 15, React, TailwindCSS, shadcn/ui
- **Backend**: Next.js API Routes, Node.js
- **Email Service**: Nodemailer with Gmail SMTP
- **Storage**: Local JSON file for email history
- **Styling**: TailwindCSS v4 with custom design system

## Setup Instructions

### 1. Clone and Install

\`\`\`bash
git clone <repository-url>
cd coldmailer-app
npm install
\`\`\`

### 2. Gmail Configuration

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password:
   - Go to [Google App Passwords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and your device
   - Copy the generated 16-character password

### 3. Environment Variables

1. Copy `.env.example` to `.env.local`:
\`\`\`bash
cp .env.example .env.local
\`\`\`

2. Fill in your credentials:
\`\`\`env
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password
\`\`\`

### 4. Add Your Resume

Place your resume file as `GaganRewala_Resume.pdf` in the `public/` directory:
\`\`\`
public/
  GaganRewala_Resume.pdf  <- Your resume file here
\`\`\`

### 5. Run the Application

\`\`\`bash
npm run dev
\`\`\`

Visit [http://localhost:3000](http://localhost:3000) to use the application.

## Usage

1. **Send Cold Email**:
   - Fill in the HR email address (required)
   - Add HR name (optional, will use "Hiring Manager" if empty)
   - Enter company name and job role (required)
   - Click "Send Cold Email"

2. **View History**:
   - Navigate to `/history` to see all sent emails
   - View timestamps, recipients, and email details

## Email Template

The application uses a professional template that includes:
- Personalized greeting and company/role information
- 2.5 years of full-stack development experience
- Technical skills in React, Node.js, databases, and DevOps
- Contact information for Gagan Rewala
- Professional closing with location and contact details

## File Structure

\`\`\`
coldmailer-app/
├── app/
│   ├── api/
│   │   ├── send-email/route.ts    # Email sending API
│   │   └── history/route.ts       # Email history API
│   ├── history/page.tsx           # Email history page
│   ├── page.tsx                   # Main application form
│   ├── layout.tsx                 # Root layout
│   └── globals.css                # Global styles
├── components/ui/                 # shadcn/ui components
├── public/
│   └── GaganRewala_Resume.pdf                 # Your resume file
├── email-logs.json               # Email history (auto-generated)
└── README.md
\`\`\`

## Security Notes

- Never commit your `.env.local` file to version control
- Use Gmail App Passwords, not your regular Gmail password
- The application stores email logs locally in `email-logs.json`
- All email sending happens server-side for security

## Customization

To customize the email template, edit the `generateEmailTemplate` function in `app/api/send-email/route.ts`. You can modify:
- Personal information and contact details
- Professional experience and skills
- Email structure and formatting

## Troubleshooting

1. **Email not sending**: Check your Gmail credentials and App Password
2. **Resume not attaching**: Ensure `GaganRewala_Resume.pdf` exists in the `public/` directory
3. **History not loading**: Check file permissions for `email-logs.json`

## License

This project is for personal use. Modify as needed for your job application process.
