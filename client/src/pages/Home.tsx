import Hero from "@/components/modules/Hero";
import TournamentCard from "@/components/modules/TournamentCard";
import { TOURNAMENTS, SPORTS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Filter, ChevronDown } from "lucide-react";

export default function Home() {
  return (
    <div className="pb-20">
      <Hero />
      
      <section className="container mx-auto px-4 -mt-20 relative z-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h2 className="text-4xl font-heading font-bold text-white mb-2">Tournaments Near You</h2>
            <p className="text-gray-400">Found {TOURNAMENTS.length} active competitions in your area</p>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
            <Button variant="outline" className="border-white/10 bg-black/40 text-white hover:bg-white/10">
              <Filter className="w-4 h-4 mr-2" /> Filters
            </Button>
            {SPORTS.map(sport => (
              <Button 
                key={sport.id} 
                variant="ghost" 
                className="border border-transparent hover:border-white/10 text-gray-400 hover:text-white hover:bg-white/5 whitespace-nowrap"
              >
                <sport.icon className="w-4 h-4 mr-2" />
                {sport.name}
              </Button>
            ))}
            <Button variant="ghost" className="text-gray-400 hover:text-white">
              Distance <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOURNAMENTS.map((tournament, index) => (
            <TournamentCard key={tournament.id} tournament={tournament} index={index} />
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" className="border-white/10 text-white hover:bg-white/5 h-12 px-8">
            Load More Tournaments
          </Button>
        </div>
      </section>
    </div>
  );
}
