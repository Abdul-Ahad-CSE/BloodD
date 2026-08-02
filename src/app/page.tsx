import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Search, Droplet, Users, Calendar, Activity, ArrowRight, ShieldCheck, MapPin } from "lucide-react";

interface ExtendedUser {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: string | null;
  organization?: string | null;
  bloodGroup?: string | null;
  location?: string | null;
}

const mockDonors = [
  { id: '1', name: 'Ayesha Rahman', bloodGroup: 'O+', location: 'Dhaka', lastDonation: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30) },
  { id: '2', name: 'Ava Khan', bloodGroup: 'A+', location: 'Sylhet', lastDonation: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60) },
  { id: '3', name: 'Rahim Sarker', bloodGroup: 'B-', location: 'Rajshahi', lastDonation: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10) },
  { id: '4', name: 'Sadia Noor', bloodGroup: 'AB+', location: 'Chittagong', lastDonation: new Date(Date.now() - 1000 * 60 * 60 * 24 * 120) }
];

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  // Fetch some donors from DB
  const donors = await prisma.user.findMany({
    where: { 
      role: 'Donor',
      name: { not: null }
    },
    take: 4,
    select: {
      id: true,
      name: true,
      bloodGroup: true,
      location: true,
      lastDonation: true,
    }
  });

  const displayDonors = donors.length > 0 ? donors : mockDonors;

  const getCompatibility = (bg: string | undefined | null) => {
    if (!bg) return "Any";
    if (bg.includes("O-")) return "All Blood Types";
    if (bg.includes("O+")) return "O+, A+, B+, AB+";
    if (bg.includes("A+")) return "A+, AB+";
    if (bg.includes("A-")) return "A+, A-, AB+, AB-";
    if (bg.includes("B+")) return "B+, AB+";
    if (bg.includes("B-")) return "B+, B-, AB+, AB-";
    if (bg.includes("AB+")) return "AB+";
    if (bg.includes("AB-")) return "AB+, AB-";
    return "Matching Types";
  };

  const extendedUser = session.user as ExtendedUser;
  const userBloodGroup = extendedUser.bloodGroup;

  return (
    <div className="flex-1 bg-gray-50/30 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Welcome Banner */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>
          
          <div className="relative z-10 flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {session.user.name || "User"}
            </h1>
            <p className="text-gray-500">
              You are signed in as a <span className="font-semibold text-primary">{extendedUser.role || "Donor"}</span>
              {extendedUser.organization ? ` from ${extendedUser.organization}` : ""}.
            </p>
          </div>
          <div className="relative z-10 flex gap-3 w-full md:w-auto">
            <Link href="/request" className="flex-1 md:flex-none bg-primary text-white px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 font-medium shadow-sm shadow-primary/20">
              <Droplet className="h-4 w-4" /> Request Blood
            </Link>
            <Link href="/donate" className="flex-1 md:flex-none bg-white border-2 border-primary/20 text-primary px-6 py-3 rounded-xl hover:bg-primary/5 transition-colors flex items-center justify-center gap-2 font-medium">
              <Calendar className="h-4 w-4" /> Schedule
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Quick Stats & Compatibility */}
          <div className="col-span-1 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Activity className="h-5 w-5 text-accent" /> Your Profile
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50">
                  <span className="text-sm text-gray-500 font-medium">Blood Group</span>
                  <span className="text-lg font-bold text-primary">{userBloodGroup || "Not specified"}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50">
                  <span className="text-sm text-gray-500 font-medium">Can Donate To</span>
                  <span className="text-sm font-semibold text-gray-800 text-right max-w-[120px]">
                    {getCompatibility(userBloodGroup)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50">
                  <span className="text-sm text-gray-500 font-medium">Location</span>
                  <span className="text-sm font-semibold text-gray-800 flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-gray-400" />
                    {extendedUser.location || "N/A"}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 shadow-sm text-white">
              <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 opacity-80" /> Premium Network
              </h2>
              <p className="text-sm text-white/80 mb-4">
                Your account is verified. You have direct access to emergency response networks in your area.
              </p>
              <button className="w-full bg-white/20 hover:bg-white/30 transition-colors py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
                View Emergency Requests <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Donor Directory */}
          <div className="col-span-1 md:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" /> Available Donors
                </h2>
                <div className="relative">
                  <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Search by location..." 
                    className="pl-9 pr-4 py-2 border rounded-full text-sm outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 w-full md:w-64"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {displayDonors.map((donor) => (
                  <div key={donor.id} className="border border-gray-100 rounded-xl p-4 hover:border-primary/30 hover:shadow-sm transition-all group">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-bold text-gray-900 group-hover:text-primary transition-colors">{donor.name}</h3>
                        <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                          <MapPin className="h-3 w-3" /> {donor.location || "Unknown"}
                        </p>
                      </div>
                      <span className="bg-red-50 text-primary font-bold px-2.5 py-1 rounded-md text-sm">
                        {donor.bloodGroup}
                      </span>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                      <span className="text-xs text-gray-400">
                        Last donated: {donor.lastDonation ? new Date(donor.lastDonation).toLocaleDateString() : 'Never'}
                      </span>
                      <button className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                        Contact
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <button className="text-sm font-medium text-gray-500 hover:text-primary transition-colors">
                  View all donors...
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
