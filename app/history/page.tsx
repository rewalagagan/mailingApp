"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Mail, Calendar, Building, User } from "lucide-react"
import Link from "next/link"

interface EmailLog {
  hrEmail: string
  hrName?: string
  companyName: string
  jobRole: string
  subject: string
  timestamp: string
  status: string
}

export default function EmailHistory() {
  const [emailHistory, setEmailHistory] = useState<EmailLog[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchEmailHistory()
  }, [])

  const fetchEmailHistory = async () => {
    try {
      const response = await fetch("/api/history")
      const data = await response.json()
      setEmailHistory(data)
    } catch (error) {
      console.error("Failed to fetch email history:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString()
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto pt-8">
          <div className="text-center">Loading email history...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto pt-8">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to ColdMailer
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Email History</h1>
            <p className="text-gray-600">Track all your sent cold emails</p>
          </div>
        </div>

        {emailHistory.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No emails sent yet</h3>
              <p className="text-gray-600 mb-4">Start sending cold emails to see your history here.</p>
              <Link href="/">
                <Button>Send Your First Email</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {emailHistory.map((email, index) => (
              <Card key={index} className="shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{email.subject}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <Calendar className="h-4 w-4" />
                        {formatDate(email.timestamp)}
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {email.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <span className="font-medium">To:</span>
                      <span>{email.hrEmail}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="h-4 w-4 text-gray-500" />
                      <span className="font-medium">Company:</span>
                      <span>{email.companyName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-500" />
                      <span className="font-medium">Role:</span>
                      <span>{email.jobRole}</span>
                    </div>
                  </div>
                  {email.hrName && (
                    <div className="mt-2 text-sm text-gray-600">
                      <span className="font-medium">HR Contact:</span> {email.hrName}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
