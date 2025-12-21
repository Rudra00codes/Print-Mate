"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { databases, DATABASE_ID } from "@/lib/appwrite";
import { Query } from "appwrite";
import { User, Mail, Shield, LogOut, Settings, Package, History, ChevronRight, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { user, isAdmin, logout } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({ totalOrders: 0, completedOrders: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;
      try {
        const response = await databases.listDocuments(
          DATABASE_ID,
          "orders",
          [Query.equal("userId", user.$id)]
        );
        const total = response.total;
        const completed = response.documents.filter(d => d.status === "delivered").length;
        setStats({ totalOrders: total, completedOrders: completed });
      } catch (error) {
        console.error("Failed to fetch profile stats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [user]);

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  if (!user) return null;

  return (
    <div className="flex flex-col min-h-screen px-4 py-8 space-y-8 max-w-lg mx-auto pb-32">
      {/* Profile Header */}
      <div className="flex flex-col items-center space-y-4 animate-in fade-in zoom-in-95 duration-500">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center text-primary shadow-[0_0_20px_rgba(245,158,11,0.2)]">
            <User size={48} />
          </div>
          <div className="absolute bottom-1 right-1 w-6 h-6 bg-secondary rounded-full border-2 border-background flex items-center justify-center text-black">
            <Shield size={12} strokeWidth={4} />
          </div>
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white">{user.name}</h1>
          <div className="flex items-center justify-center space-x-2 mt-1">
            <p className="text-slate-500 text-sm flex items-center space-x-2">
              <Mail size={14} />
              <span>{user.email}</span>
            </p>
            {isAdmin && (
              <span className="px-2 py-0.5 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/20">
                ADMIN
              </span>
            )}
          </div>
        </div>
      </div>

      {isAdmin ? (
        <div className="glass-card p-6 border-primary/30 bg-primary/5 flex flex-col space-y-4 animate-in slide-in-from-bottom-2 duration-500">
          <div className="flex items-center space-x-3 text-primary">
            <Activity size={24} />
            <h3 className="font-bold uppercase tracking-widest text-sm italic">Admin Access Active</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            You are logged in as a system administrator. Tap below to manage orders and monitor campus operations.
          </p>
          <button
            onClick={() => router.push("/admin")}
            className="w-full py-4 bg-primary text-black font-black uppercase tracking-tighter text-lg rounded-xl flex items-center justify-center group"
          >
            Open Dashboard
            <ChevronRight className="ml-2 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      ) : (
        /* Stats Bento Grid */
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card p-5 border-glass-border flex flex-col space-y-2">
            <div className="flex items-center space-x-2 text-primary">
              <Package size={18} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Total Prints</span>
            </div>
            <p className="text-3xl font-bold text-white">{stats.totalOrders}</p>
          </div>
          <div className="glass-card p-5 border-glass-border flex flex-col space-y-2">
            <div className="flex items-center space-x-2 text-secondary">
              <Activity size={18} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Success Rate</span>
            </div>
            <p className="text-3xl font-bold text-white">
              {stats.totalOrders > 0 ? Math.round((stats.completedOrders / stats.totalOrders) * 100) : 0}%
            </p>
          </div>
        </div>
      )}

      {/* Account Settings Menu */}
      <div className="space-y-3">
        <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-2">Account Settings</p>

        <div className="glass-card overflow-hidden border-glass-border">
          <button className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors text-left group">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-white transition-colors">
                <Settings size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Edit Profile</p>
                <p className="text-[10px] text-slate-500">Update name and preferences</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-slate-600 transition-transform group-hover:translate-x-1" />
          </button>

          <button className="w-full flex items-center justify-between p-4 border-t border-glass-border hover:bg-white/5 transition-colors text-left group">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-white transition-colors">
                <Shield size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Security</p>
                <p className="text-[10px] text-slate-500">Manage password and sessions</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-slate-600 transition-transform group-hover:translate-x-1" />
          </button>

          <button className="w-full flex items-center justify-between p-4 border-t border-glass-border hover:bg-white/5 transition-colors text-left group">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-white transition-colors">
                <History size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Login History</p>
                <p className="text-[10px] text-slate-500">View recent activity</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-slate-600 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Logout Action */}
      <div className="pt-4">
        <button
          onClick={handleLogout}
          className="w-full group flex items-center justify-center space-x-3 py-4 rounded-full border-2 border-destructive/20 bg-destructive/5 text-destructive font-bold hover:bg-destructive hover:text-white transition-all duration-300"
        >
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>

      <p className="text-center text-[10px] text-slate-600 uppercase tracking-[0.2em]">
        PrintMate v0.1.0 • Secure Session
      </p>
    </div>
  );
}

function Check({ className, size, strokeWidth }: { className?: string; size?: number; strokeWidth?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || 24}
      height={size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth || 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
