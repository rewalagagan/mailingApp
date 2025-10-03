"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Loader2, Mail, Send } from "lucide-react"

interface EmailFormData {
  hrEmail: string
  hrName: string
  companyName: string
  jobRole: string
}

export default function ColdMailerApp() {
  const [formData, setFormData] = useState<EmailFormData>({
    hrEmail: "",
    hrName: "",
    companyName: "",
    jobRole: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.hrEmail || !formData.companyName || !formData.jobRole) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    console.log("[v0] Submitting form with data:", formData)

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()
      console.log("[v0] API response:", { status: response.status, result })

      if (response.ok) {
        toast({
          title: "Email Sent Successfully!",
          description: `Cold email sent to ${formData.hrEmail}`,
        })
        // Reset form
        setFormData({
          hrEmail: "",
          hrName: "",
          companyName: "",
          jobRole: "",
        })
      } else if (response.status === 409 && result?.error === "ALREADY_SENT") {
        toast({
          title: "Already sent",
          description: result?.message || "Email already sent to this address",
          variant: "destructive",
        })
        return
      } else {
        throw new Error(result.error || "Failed to send email")
      }
    } catch (error) {
      console.log("[v0] Error occurred:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send email",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto pt-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Mail className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">ColdMailer</h1>
          </div>
          <p className="text-gray-600">Automated cold email generator for job applications</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Send className="h-5 w-5" />
              Send Cold Email
            </CardTitle>
            <CardDescription>
              Fill in the details below to generate and send a professional cold email with your resume attached.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hrEmail">HR Email Address *</Label>
                  <Input
                    id="hrEmail"
                    name="hrEmail"
                    type="email"
                    placeholder="hr@company.com"
                    value={formData.hrEmail}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hrName">HR Name (Optional)</Label>
                  <Input
                    id="hrName"
                    name="hrName"
                    type="text"
                    placeholder="John Doe"
                    value={formData.hrName}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name *</Label>
                  <Input
                    id="companyName"
                    name="companyName"
                    type="text"
                    placeholder="Tech Corp Inc."
                    value={formData.companyName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="jobRole">Job Role / Opening Title *</Label>
                  <Input
                    id="jobRole"
                    name="jobRole"
                    type="text"
                    placeholder="Full Stack Developer"
                    value={formData.jobRole}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <Button type="submit" 
              className="w-full bg-violet-600 hover:bg-violet-700 text-white"
              disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending Email...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Cold Email
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">Your resume will be automatically attached to the email</p>
        </div>
      </div>
    </div>
  )
}
