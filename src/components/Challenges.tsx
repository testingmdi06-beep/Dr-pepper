import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trophy, 
  Camera, 
  Vote, 
  Star, 
  Gift, 
  Users, 
  TrendingUp, 
  CheckCircle2,
  Lock,
  ArrowRight,
  Flame
} from "lucide-react";

interface Challenge {
  id: string;
  title: string;
  type: "poll" | "creative" | "social";
  points: number;
  description: string;
  completed: boolean;
  tag?: string;
  icon: any;
}

const INITIAL_CHALLENGES: Challenge[] = [
  {
    id: "poll-1",
    title: "The Ultimate Sip",
    type: "poll",
    points: 100,
    description: "Cold over ice or straight from the can? Cast your vote.",
    completed: false,
    icon: Vote,
  },
  {
    id: "creative-1",
    title: "Cherry Red Aesthetic",
    type: "creative",
    points: 500,
    description: "Share a photo of your most 'Dr Pepper' outfit with #DPStyle.",
    completed: false,
    tag: "#DPStyle",
    icon: Camera,
  },
  {
    id: "social-1",
    title: "Invite the Crew",
    type: "social",
    points: 250,
    description: "Get 3 friends to join the Pepper Circle.",
    completed: false,
    icon: Users,
  }
];

const LEADERBOARD = [
  { name: "CherryMaster99", points: 12500, avatar: "CM" },
  { name: "PepperQueen", points: 11200, avatar: "PQ" },
  { name: "SodaSurfer", points: 10800, avatar: "SS" },
  { name: "ZeroHero", points: 9400, avatar: "ZH" },
  { name: "FizzyVibes", points: 8900, avatar: "FV" },
];

export const Challenges = () => {
  const [points, setPoints] = React.useState(1250);
  const [activeChallenges, setActiveChallenges] = React.useState(INITIAL_CHALLENGES);
  const [level, setLevel] = React.useState(4);
  const [completedList, setCompletedList] = React.useState<string[]>([]);

  const completeChallenge = (id: string, p: number) => {
    if (completedList.includes(id)) return;
    
    setPoints(prev => prev + p);
    setCompletedList(prev => [...prev, id]);
    setActiveChallenges(prev => prev.map(c => c.id === id ? { ...c, completed: true } : c));
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-carbon-black">
      <div className="max-w-7xl mx-auto">
        {/* Header / Stats Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div>
            <h1 className="text-5xl md:text-7xl font-display font-bold italic tracking-tighter uppercase">
              THE PEPPER <span className="text-dr-pepper">CHALLENGE.</span>
            </h1>
            <p className="text-white/40 mt-4 uppercase tracking-[0.3em] text-xs">Level Up your obsession. Earn exclusive drops.</p>
          </div>
          
          <div className="flex gap-4">
            <div className="glass p-6 rounded-3xl text-center min-w-[140px]">
              <div className="flex items-center justify-center gap-2 mb-1 text-dr-pepper">
                <Flame size={16} className="fill-current" />
                <span className="text-xs uppercase font-bold tracking-widest">Level</span>
              </div>
              <p className="text-4xl font-display font-bold">{level}</p>
            </div>
            <div className="glass p-6 rounded-3xl text-center min-w-[140px] border-dr-pepper/30 bg-dr-pepper/5">
              <div className="flex items-center justify-center gap-2 mb-1 text-white/50">
                <Star size={16} />
                <span className="text-xs uppercase font-bold tracking-widest">Points</span>
              </div>
              <motion.p 
                key={points}
                initial={{ scale: 1.2, color: "#71121F" }}
                animate={{ scale: 1, color: "#FFF" }}
                className="text-4xl font-display font-bold"
              >
                {points.toLocaleString()}
              </motion.p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Missions Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-display font-bold uppercase tracking-widest">Active Missions</h3>
              <div className="flex items-center gap-2 text-dr-pepper text-[10px] font-bold uppercase tracking-widest">
                <TrendingUp size={14} /> Newest Drops
              </div>
            </div>

            <div className="grid gap-4">
              {activeChallenges.map((challenge) => (
                <motion.div
                  key={challenge.id}
                  layout
                  className={`glass p-8 rounded-[32px] group transition-all ${challenge.completed ? 'opacity-50 border-green-500/20' : 'hover:border-dr-pepper/50'}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex gap-6">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${challenge.completed ? 'bg-green-500/10 text-green-500' : 'bg-dr-pepper/10 text-dr-pepper group-hover:scale-110 transition-transform'}`}>
                        <challenge.icon size={32} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="text-2xl font-display font-bold uppercase">{challenge.title}</h4>
                          {challenge.completed && <CheckCircle2 size={20} className="text-green-500" />}
                        </div>
                        <p className="text-white/50 text-sm max-w-md">{challenge.description}</p>
                        {challenge.tag && (
                          <span className="inline-block mt-3 px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-dr-pepper uppercase tracking-widest border border-white/5">
                            {challenge.tag}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-display font-bold">+{challenge.points}</p>
                      <p className="text-[10px] text-white/30 uppercase font-bold">Points</p>
                    </div>
                  </div>
                  
                  {!challenge.completed && (
                    <div className="mt-8 flex justify-end">
                      <button 
                        onClick={() => completeChallenge(challenge.id, challenge.points)}
                        className="px-8 py-3 bg-white text-dr-pepper rounded-full font-bold uppercase tracking-widest text-xs hover:bg-dr-pepper hover:text-white transition-all transform active:scale-95"
                      >
                        {challenge.type === 'poll' ? 'Cast Vote' : challenge.type === 'creative' ? 'Upload Content' : 'Start Task'}
                      </button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Badges / Unlockables */}
            <div className="mt-12">
              <h3 className="text-xl font-display font-bold uppercase tracking-widest mb-6">Your Trophies</h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: "23 Flavourist", icon: Trophy, unlocked: true },
                  { name: "Social Star", icon: Star, unlocked: true },
                  { name: "Night Gamer", icon: Lock, unlocked: false },
                  { name: "Mystery Solver", icon: Lock, unlocked: false },
                ].map((badge) => (
                  <div key={badge.name} className={`p-4 glass rounded-[24px] flex flex-col items-center gap-2 w-32 border-dashed ${!badge.unlocked && 'opacity-30'}`}>
                    <badge.icon size={24} className={badge.unlocked ? 'text-dr-pepper' : 'text-white'} />
                    <span className="text-[9px] uppercase font-bold tracking-widest text-center">{badge.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leaderboard Column */}
          <div className="space-y-8">
            <div className="glass p-8 rounded-[40px] bg-gradient-to-b from-white/5 to-transparent border-white/5">
              <div className="flex items-center gap-3 mb-8">
                <Trophy className="text-yellow-500" size={24} />
                <h3 className="text-xl font-display font-bold uppercase tracking-widest">Global Order</h3>
              </div>
              
              <div className="space-y-4">
                {LEADERBOARD.map((user, i) => (
                  <div key={user.name} className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-colors group">
                    <div className="flex items-center gap-4">
                      <span className={`w-6 text-xs font-bold ${i < 3 ? 'text-dr-pepper' : 'text-white/20'}`}>0{i + 1}</span>
                      <div className="w-10 h-10 rounded-full bg-dr-pepper/20 flex items-center justify-center text-xs font-bold text-dr-pepper border border-dr-pepper/20">
                        {user.avatar}
                      </div>
                      <span className="font-bold text-sm">{user.name}</span>
                    </div>
                    <span className="font-display font-bold text-sm text-white/50">{user.points.toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-white/5">
                <div className="flex items-center justify-between p-4 bg-dr-pepper/10 rounded-2xl border border-dr-pepper/20">
                   <div className="flex items-center gap-4">
                      <span className="text-xs font-bold text-dr-pepper">44th</span>
                      <span className="font-bold text-sm italic">YOU</span>
                   </div>
                   <span className="font-display font-bold text-sm">{points.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Rewards Card */}
            <div className="glass p-8 rounded-[40px] bg-dr-pepper/80 text-white relative overflow-hidden group border-none shadow-2xl shadow-dr-pepper/20">
              <Gift className="absolute top-[-20px] right-[-20px] w-32 h-32 opacity-10 rotate-12 group-hover:rotate-45 transition-transform duration-700" />
              <h3 className="text-2xl font-display font-bold mb-2">REWARDS.</h3>
              <p className="text-xs uppercase tracking-widest opacity-80 mb-6 font-medium">Use points to unlock the vault.</p>
              
              <div className="space-y-3 relative z-10">
                <div className="flex items-center justify-between p-3 bg-black/20 rounded-xl">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Mystery Hoodie</span>
                  <span className="text-[10px] font-bold px-2 py-1 bg-white text-dr-pepper rounded-md">10K</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-black/20 rounded-xl">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Golden Can</span>
                  <span className="text-[10px] font-bold px-2 py-1 bg-white text-dr-pepper rounded-md">25K</span>
                </div>
              </div>

              <button className="w-full mt-6 bg-white text-dr-pepper py-3 rounded-full font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-cream transition-colors">
                ENTER REDEMPTION SPACE <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
