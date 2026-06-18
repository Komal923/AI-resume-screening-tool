
import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Video, Calendar, Users, Check } from 'lucide-react';

const LiveDemoRequest = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [demoType, setDemoType] = useState('video-call');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      toast.success("Your demo request has been submitted!", {
        description: "Our team will contact you shortly to schedule your personalized demo."
      });
    }, 1500);
  };
  
  if (isSubmitted) {
    return (
      <Card className="w-full">
        <CardContent className="pt-6">
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 dark:bg-green-900/30">
              <Check className="h-8 w-8 text-green-600 dark:text-green-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Request Submitted!</h3>
            <p className="text-muted-foreground mb-6">
              Thank you for your interest in Navbharat Resume Screening Tool. Our team will reach out to you shortly to schedule your personalized demo.
            </p>
            <Button variant="outline" onClick={() => setIsSubmitted(false)}>
              Submit Another Request
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Request a Live Demo</CardTitle>
        <CardDescription>
          Schedule a personalized demo with our product specialists to see how our AI can transform your hiring process.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@company.com"
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="company">Company</Label>
            <Input 
              id="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Your company name"
              required
            />
          </div>
          
          <div className="space-y-3">
            <Label>Preferred Demo Type</Label>
            <RadioGroup 
              value={demoType} 
              onValueChange={setDemoType}
              className="flex flex-col space-y-3"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="video-call" id="video-call" />
                <Label htmlFor="video-call" className="flex items-center cursor-pointer">
                  <Video className="h-4 w-4 mr-2 text-primary" />
                  One-on-one Video Call (30 min)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="webinar" id="webinar" />
                <Label htmlFor="webinar" className="flex items-center cursor-pointer">
                  <Users className="h-4 w-4 mr-2 text-primary" />
                  Group Webinar Session (45 min)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="scheduled" id="scheduled" />
                <Label htmlFor="scheduled" className="flex items-center cursor-pointer">
                  <Calendar className="h-4 w-4 mr-2 text-primary" />
                  Scheduled Product Tour (1 hour)
                </Label>
              </div>
            </RadioGroup>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="message">Tell us about your hiring needs</Label>
            <Textarea 
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Please share your current recruitment challenges and what you'd like to learn more about..."
              rows={4}
            />
          </div>
          
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Request Demo"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex justify-center border-t pt-4 text-sm text-muted-foreground">
        You'll receive a confirmation email with next steps shortly after submission.
      </CardFooter>
    </Card>
  );
};

export default LiveDemoRequest;
