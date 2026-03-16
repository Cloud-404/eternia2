"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Search,
  Filter,
  Clock,
  Star,
  Heart,
  MessageCircle,
  Phone,
  CheckCircle,
  Users,
} from "lucide-react";

interface PeerListener {
  id: string;
  name: string;
  specialization: string;
  sessions_completed: number;
  rating: number;
  availability: string;
  initials: string;
  is_good_listener: boolean;
  bio: string;
}

export default function PeerConnectPage() {
  const [listeners, setListeners] = useState<PeerListener[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedListener, setSelectedListener] = useState<PeerListener | null>(
    null,
  );
  const [connectionType, setConnectionType] = useState<"chat" | "voice">(
    "chat",
  );
  const [connectionStep, setConnectionStep] = useState<
    "select" | "connecting" | "connected"
  >("select");

  useEffect(() => {
    async function fetchListeners() {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("peer_listeners")
        .select("*")
        .order("rating", { ascending: false });

      if (!error && data) {
        setListeners(data);
      }
      setLoading(false);
    }
    fetchListeners();
  }, []);

  const filteredListeners = listeners.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.specialization.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleConnect = (listener: PeerListener) => {
    setSelectedListener(listener);
    setConnectionStep("select");
  };

  const startConnection = () => {
    setConnectionStep("connecting");
    setTimeout(() => {
      setConnectionStep("connected");
    }, 2000);
  };

  const closeDialog = () => {
    setSelectedListener(null);
    setConnectionStep("select");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 bg-white border-neo neo-shadow p-6 inline-block">
          <h1 className="text-3xl md:text-4xl font-black uppercase text-foreground mb-2">
            Peer Connect
          </h1>
          <p className="text-foreground font-bold border-t-2 border-black pt-2">
            Connect with trained peer listeners who understand what you&apos;re
            going through
          </p>
        </div>

        {/* Info Banner */}
        <div className="mb-8 bg-secondary border-neo neo-shadow-sm p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white border-neo">
              <Users className="h-5 w-5 text-black" />
            </div>
            <div>
              <h3 className="font-black uppercase text-foreground">
                Safe & Confidential
              </h3>
              <p className="text-sm font-bold text-foreground mt-1">
                Our peer listeners are trained students who understand what
                you&apos;re going through. All conversations are anonymous and
                confidential.
              </p>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-black font-bold" />
            <Input
              placeholder="Search by name or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 bg-white border-neo hover:neo-shadow-sm focus-visible:neo-shadow-sm text-base font-bold"
            />
          </div>
          <Button variant="outline" className="h-12 bg-white text-black font-black uppercase border-neo hover:-translate-y-1 hover:neo-shadow-sm">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        {/* Listener Cards */}
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="h-16 w-16 rounded-full bg-muted" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-3/4 rounded bg-muted" />
                      <div className="h-3 w-1/2 rounded bg-muted" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredListeners.map((listener) => (
              <Card
                key={listener.id}
                className="cursor-pointer transition-all border-neo neo-shadow bg-white hover:-translate-y-1 hover:neo-shadow-sm rounded-none"
                onClick={() => handleConnect(listener)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 border-b-2 border-black pb-4">
                    <Avatar className="h-16 w-16 border-neo rounded-none">
                      <AvatarFallback className="bg-primary text-white font-black uppercase text-lg rounded-none">
                        {listener.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-black uppercase text-foreground">
                        {listener.name}
                      </h3>

                      {/* Good Listener Tag */}
                      {listener.is_good_listener && (
                        <div className="mt-1 flex items-center gap-1">
                          <Heart className="h-3 w-3 fill-black text-black" />
                          <span className="text-xs font-black uppercase text-foreground bg-accent px-1 border-2 border-black">
                            Good Listener
                          </span>
                        </div>
                      )}

                      <p className="mt-1 text-sm font-bold text-foreground uppercase pt-1">
                        {listener.specialization}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-black text-black" />
                          <span className="text-sm font-black uppercase">
                            {listener.rating}
                          </span>
                        </div>
                        <span className="font-black text-foreground">·</span>
                        <span className="text-sm font-bold text-foreground">
                          {listener.sessions_completed} sessions
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <Badge
                      variant={
                        listener.availability === "Available"
                          ? "default"
                          : "secondary"
                      }
                      className="rounded-none border-neo font-black uppercase"
                    >
                      <Clock className="mr-1 h-3 w-3" />
                      {listener.availability}
                    </Badge>
                    <Button size="sm" className="rounded-none border-neo bg-primary text-white font-black uppercase hover:-translate-y-1 hover:neo-shadow-sm">
                      Connect
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {filteredListeners.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No listeners found matching your search.
            </p>
          </div>
        )}
      </main>

      {/* Connection Dialog */}
      <Dialog open={!!selectedListener} onOpenChange={closeDialog}>
        <DialogContent className="sm:max-w-md border-neo neo-shadow rounded-none bg-white">
          {connectionStep === "connecting" ? (
            <div className="flex flex-col items-center py-12 text-center">
              <div className="relative mb-6">
                <div className="h-20 w-20 animate-ping border-neo bg-primary absolute inset-0 rounded-none" />
                <Avatar className="relative h-20 w-20 border-neo rounded-none">
                  <AvatarFallback className="bg-white text-xl font-black uppercase text-primary rounded-none">
                    {selectedListener?.initials}
                  </AvatarFallback>
                </Avatar>
              </div>
              <DialogTitle className="text-xl font-black uppercase">Connecting...</DialogTitle>
              <DialogDescription className="mt-2 font-bold text-foreground">
                Please wait while we connect you with {selectedListener?.name}
              </DialogDescription>
            </div>
          ) : connectionStep === "connected" ? (
            <div className="flex flex-col items-center py-8 text-center border-t-4 border-primary mt-4 pt-8">
              <div className="mb-4 flex h-16 w-16 items-center justify-center bg-green-500 border-neo neo-shadow-sm">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <DialogTitle className="text-xl font-black uppercase">Connected!</DialogTitle>
              <DialogDescription className="mt-2 font-bold text-foreground">
                You are now connected with {selectedListener?.name}. Remember,
                this is a safe space.
              </DialogDescription>
              <Button className="mt-6 w-full border-neo font-black uppercase bg-primary text-white hover:-translate-y-1 hover:neo-shadow-sm" onClick={closeDialog}>
                Start Conversation
              </Button>
            </div>
          ) : (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4">
                  <Avatar className="h-14 w-14 border-neo rounded-none">
                    <AvatarFallback className="bg-secondary text-black font-black uppercase text-lg rounded-none">
                      {selectedListener?.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <DialogTitle className="flex items-center gap-2 font-black uppercase text-lg">
                      {selectedListener?.name}
                      {selectedListener?.is_good_listener && (
                        <Badge variant="secondary" className="gap-1 text-[10px] font-black uppercase border-neo rounded-none bg-accent">
                          <Heart className="h-3 w-3 fill-black text-black" />
                          Good Listener
                        </Badge>
                      )}
                    </DialogTitle>
                    <DialogDescription className="font-bold text-foreground">
                      {selectedListener?.specialization}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* Bio */}
                <div className="bg-white border-neo p-4">
                  <p className="text-sm font-bold text-foreground">
                    {selectedListener?.bio}
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="border-neo bg-secondary p-3 text-center neo-shadow-sm">
                    <div className="flex items-center justify-center gap-1">
                      <Star className="h-4 w-4 fill-black text-black" />
                      <span className="font-black">
                        {selectedListener?.rating}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-foreground uppercase border-t-2 border-black pt-1 mt-1">Rating</p>
                  </div>
                  <div className="border-neo bg-primary text-white p-3 text-center neo-shadow-sm">
                    <div className="font-black">
                      {selectedListener?.sessions_completed}
                    </div>
                    <p className="text-xs font-bold text-white uppercase border-t-2 border-black pt-1 mt-1">Sessions</p>
                  </div>
                </div>

                {/* Connection Type */}
                <div className="space-y-3">
                  <label className="text-sm font-black uppercase">
                    How would you like to connect?
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant={
                        connectionType === "chat" ? "default" : "outline"
                      }
                      className={`flex-col gap-1 py-4 h-20 border-neo transition-all ${connectionType === "chat" ? 'bg-primary text-white neo-shadow-sm' : 'bg-white text-black hover:-translate-y-1 hover:neo-shadow-sm'}`}
                      onClick={() => setConnectionType("chat")}
                    >
                      <MessageCircle className="h-5 w-5" />
                      <span className="text-xs font-black uppercase">Text Chat</span>
                    </Button>
                    <Button
                      variant={
                        connectionType === "voice" ? "default" : "outline"
                      }
                      className={`flex-col gap-1 py-4 h-20 border-neo transition-all ${connectionType === "voice" ? 'bg-primary text-white neo-shadow-sm' : 'bg-white text-black hover:-translate-y-1 hover:neo-shadow-sm'}`}
                      onClick={() => setConnectionType("voice")}
                    >
                      <Phone className="h-5 w-5" />
                      <span className="text-xs font-black uppercase">Voice Call</span>
                    </Button>
                  </div>
                </div>

                {/* Connect Button */}
                <Button
                  className="w-full border-neo bg-primary text-white font-black uppercase hover:-translate-y-1 hover:neo-shadow-sm h-12"
                  onClick={startConnection}
                  disabled={
                    !selectedListener?.availability
                      ?.toLowerCase()
                      .includes("available")
                  }
                >
                  {selectedListener?.availability
                    ?.toLowerCase()
                    .includes("available")
                    ? "Connect Now"
                    : "Currently Unavailable"}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
