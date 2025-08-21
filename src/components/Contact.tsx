import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { MapPin, Mail, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">Contact Us</h2>
          <div className="flex justify-center space-x-8 text-2xl">
            <MapPin className="w-8 h-8" />
            <Mail className="w-8 h-8" />
            <Phone className="w-8 h-8" />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="bg-card shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Hi there, how can we help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Input
                placeholder="Your Name"
                className="bg-muted border-0"
              />
              <Input
                type="email"
                placeholder="Yourmail@example.com"
                className="bg-muted border-0"
              />
              <Textarea
                placeholder="Ask Our About Services"
                className="bg-muted border-0 min-h-[120px]"
              />
              
              <div className="space-y-4">
                <Label className="text-lg font-semibold">Where Did You Hear About Us?</Label>
                <RadioGroup defaultValue="" className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="linkedin" id="linkedin" />
                    <Label htmlFor="linkedin">LinkedIn</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="instagram" id="instagram" />
                    <Label htmlFor="instagram">Instagram</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="jobads" id="jobads" />
                    <Label htmlFor="jobads">Job Ads</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="events" id="events" />
                    <Label htmlFor="events">Events and Seminars</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="other" id="other" />
                    <Label htmlFor="other">Other</Label>
                  </div>
                </RadioGroup>
              </div>

              <Button variant="cta" className="w-full" size="lg">
                Send Message
              </Button>
            </CardContent>
          </Card>

          {/* Map Placeholder */}
          <div className="bg-muted rounded-lg h-[500px] flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">Interactive Map</p>
              <p className="text-sm text-muted-foreground mt-2">📍 Coding Collective</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;