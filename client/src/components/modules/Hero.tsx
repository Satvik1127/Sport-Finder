import { motion } from "framer-motion";
import { Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/images/hero-bg.png";

export default function Hero() {
  return (
    <div className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Sports Stadium"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-navy-950/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-emerald-400 text-xs font-bold tracking-widest uppercase mb-6">
            Live Sports Network
          </span>
          <h1 className="text-6xl md:text-8xl font-heading font-bold text-white mb-4 leading-tight">
            FIND TOURNAMENTS
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              NEAR YOU
            </span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-8 font-light">
            Discover local competitions, register your team, and dominate the field.
            The ultimate platform for grassroots sports.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Button size="lg" className="w-full sm:w-auto btn-gradient h-12 px-8 text-md">
              <MapPin className="mr-2 w-4 h-4" />
              Allow Location
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-md border-white/20 hover:bg-white/10 text-white bg-transparent">
              <Search className="mr-2 w-4 h-4" />
              Search City
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
