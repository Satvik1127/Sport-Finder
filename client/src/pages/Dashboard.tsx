import { USER_STATS, TOURNAMENTS } from "@/lib/mock-data";
import TournamentCard from "@/components/modules/TournamentCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Calendar, Medal } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row items-center gap-6 mb-12">
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full blur opacity-75"></div>
          <Avatar className="h-24 w-24 border-2 border-black relative">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        </div>
        <div>
          <h1 className="text-4xl font-heading font-bold text-white mb-1">Welcome back, Jordan</h1>
          <p className="text-gray-400">Semi-Pro Athlete • San Francisco, CA</p>
        </div>
        
        <div className="flex-1" />
        
        <div className="flex gap-4">
          <div className="text-center px-6 py-3 glass-panel rounded-xl">
            <div className="text-2xl font-bold text-white">{USER_STATS.played}</div>
            <div className="text-xs text-gray-400 uppercase tracking-wider">Played</div>
          </div>
          <div className="text-center px-6 py-3 glass-panel rounded-xl">
            <div className="text-2xl font-bold text-emerald-400">{USER_STATS.won}</div>
            <div className="text-xs text-gray-400 uppercase tracking-wider">Won</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         <Card className="glass-card border-0">
           <CardHeader className="pb-2">
             <CardTitle className="text-gray-400 text-sm font-medium flex items-center gap-2">
               <Calendar className="w-4 h-4 text-blue-400" /> Upcoming Matches
             </CardTitle>
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-bold text-white">{USER_STATS.upcoming}</div>
             <p className="text-xs text-gray-500 mt-1">Next match in 2 days</p>
           </CardContent>
         </Card>
         
         <Card className="glass-card border-0">
           <CardHeader className="pb-2">
             <CardTitle className="text-gray-400 text-sm font-medium flex items-center gap-2">
               <Trophy className="w-4 h-4 text-amber-400" /> Current Rank
             </CardTitle>
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-bold text-white">#42</div>
             <p className="text-xs text-gray-500 mt-1">Top 5% in your area</p>
           </CardContent>
         </Card>
         
         <Card className="glass-card border-0">
           <CardHeader className="pb-2">
             <CardTitle className="text-gray-400 text-sm font-medium flex items-center gap-2">
               <Medal className="w-4 h-4 text-purple-400" /> Achievements
             </CardTitle>
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-bold text-white">8</div>
             <p className="text-xs text-gray-500 mt-1">Latest: "Hat Trick Hero"</p>
           </CardContent>
         </Card>
      </div>

      <h2 className="text-2xl font-heading font-bold text-white mb-6 pl-1 border-l-4 border-blue-500">Your Registered Tournaments</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TOURNAMENTS.slice(0, 2).map((tournament, index) => (
          <TournamentCard key={tournament.id} tournament={tournament} index={index} />
        ))}
      </div>
    </div>
  );
}
