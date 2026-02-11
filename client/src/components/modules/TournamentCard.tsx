import { Calendar, MapPin, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface TournamentCardProps {
  tournament: {
    id: number;
    name: string;
    sport: string;
    location: string;
    distance: string;
    date: string;
    time: string;
    price: string;
    image: string;
    spots: string;
  };
  index?: number;
}

export default function TournamentCard({ tournament, index = 0 }: TournamentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="glass-card overflow-hidden border-0 group">
        <div className="relative h-48 overflow-hidden">
          <div className="absolute top-4 left-4 z-10">
            <Badge className="bg-blue-600/90 hover:bg-blue-600 border-0 backdrop-blur-md text-white">
              {tournament.sport}
            </Badge>
          </div>
          <div className="absolute top-4 right-4 z-10">
            <Badge variant="outline" className="bg-black/50 border-white/20 text-white backdrop-blur-md">
              {tournament.distance}
            </Badge>
          </div>
          <img
            src={tournament.image}
            alt={tournament.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />
        </div>

        <CardHeader className="relative -mt-12 px-5 pb-2">
          <h3 className="text-2xl font-heading text-white font-bold group-hover:text-blue-400 transition-colors">
            {tournament.name}
          </h3>
          <div className="flex items-center text-gray-400 text-sm">
            <MapPin className="w-3 h-3 mr-1 text-emerald-500" />
            {tournament.location}
          </div>
        </CardHeader>

        <CardContent className="px-5 py-4 space-y-3">
          <div className="flex justify-between items-center text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-400" />
              <span>{tournament.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>{tournament.time}</span>
            </div>
          </div>
          
          <div className="flex justify-between items-center pt-2 border-t border-white/5">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Users className="w-4 h-4" />
              <span>Spots: <span className="text-white">{tournament.spots}</span></span>
            </div>
            <span className="text-lg font-bold text-emerald-400">{tournament.price}</span>
          </div>
        </CardContent>

        <CardFooter className="px-5 pb-5">
          <Button className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/10">
            View Details
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
