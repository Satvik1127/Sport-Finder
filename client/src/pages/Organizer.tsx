import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CalendarIcon, Plus } from "lucide-react";

export default function Organizer() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-heading font-bold text-white">Organizer Portal</h1>
          <p className="text-gray-400">Create and manage your tournaments.</p>
        </div>
        <Button className="btn-gradient">
          <Plus className="w-4 h-4 mr-2" /> Create New
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-white">Create Tournament</CardTitle>
              <CardDescription>Fill in the details to launch a new competition.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-300">Tournament Name</Label>
                  <Input id="name" placeholder="Summer Cup 2026" className="bg-black/20 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sport" className="text-gray-300">Sport</Label>
                  <Select>
                    <SelectTrigger className="bg-black/20 border-white/10 text-white">
                      <SelectValue placeholder="Select sport" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cricket">Cricket</SelectItem>
                      <SelectItem value="kabaddi">Kabaddi</SelectItem>
                      <SelectItem value="soccer">Soccer</SelectItem>
                      <SelectItem value="basketball">Basketball</SelectItem>
                      <SelectItem value="tennis">Tennis</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date" className="text-gray-300">Date</Label>
                  <div className="relative">
                    <Input id="date" type="date" className="bg-black/20 border-white/10 text-white pl-10" />
                    <CalendarIcon className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fee" className="text-gray-300">Entry Fee (₹)</Label>
                  <Input id="fee" placeholder="500.00" className="bg-black/20 border-white/10 text-white" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location" className="text-gray-300">Location</Label>
                <Input id="location" placeholder="Stadium Address" className="bg-black/20 border-white/10 text-white" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="desc" className="text-gray-300">Description</Label>
                <Textarea id="desc" placeholder="Tournament rules and details..." className="bg-black/20 border-white/10 text-white h-24" />
              </div>

              <Button className="w-full btn-gradient mt-4">Publish Tournament</Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-card border-0 bg-emerald-900/10 border-emerald-500/20">
            <CardHeader>
              <CardTitle className="text-white text-lg">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Active Tournaments</span>
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Total Registrations</span>
                <span className="text-2xl font-bold text-white">48</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Revenue</span>
                <span className="text-2xl font-bold text-emerald-400">₹2,40,000</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
