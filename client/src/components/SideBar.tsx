"use client";
import { LogOut, PanelLeft, Search } from "lucide-react";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const SideBar = () => {
  const [sideBarOpen, setSidebarOpen] = useState(true);

  return (
    <div className={`${sideBarOpen ? "block" : "hidden" } flex flex-col h-screen p-4 bg-sidebar border-sidebar-border rounded-md w-xs`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold grow text-center">EarthVision</h2>
        <div onClick={() => setSidebarOpen(!sideBarOpen)}>
          <PanelLeft size={20} />
        </div>
      </div>

      {/* New Chat */}
      <div className="mb-4">
        <Button className="w-full bg-primary text-primary-foreground rounded-md">
          New Chat
        </Button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 mb-4">
        <Search className="h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search chat" className="flex-1 h-10 rounded-md" />
      </div>

      {/* Chat History - takes remaining space */}
      <div className="flex-1 flex flex-col justify-between p-2 overflow-y-auto">
        <h1 className="font-semibold mb-2">Chat History Threads</h1>
        <div className="flex items-center gap-2">
          <LogOut size={16} />
          <span>LogOut</span>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
