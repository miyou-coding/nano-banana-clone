"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, User as UserIcon } from "lucide-react";

interface AuthButtonProps {
  user: User | null;
}

export default function AuthButton({ user: initialUser }: AuthButtonProps) {
  const [user, setUser] = useState<User | null>(initialUser);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const supabase = createClient();

  const handleLogin = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
      });
      const data = await response.json();
      if (response.ok && data.url) {
        window.location.href = data.url as string;
        return;
      }
      // Surface server error to user (e.g., Supabase project paused)
      const message = (data?.error as string) || "Login failed. Please try again later.";
      setErrorMsg(message);
    } catch (error) {
      console.error("Login error:", error);
      setErrorMsg("Network or server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });
      setUser(null);
      window.location.reload();
    } catch (error) {
      console.error("Logout error:", error);
      setErrorMsg("Failed to sign out. Please refresh and try again.");
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <div className="flex flex-col items-end gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" disabled={loading}>
              <UserIcon className="w-4 h-4 mr-2" />
              {user.user_metadata?.user_name || user.email}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {errorMsg ? (
          <div className="text-xs text-red-600 max-w-xs text-right">
            {errorMsg}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <Button
        variant="outline"
        onClick={handleLogin}
        disabled={loading}
      >
        {loading ? "Loading..." : "Sign In with GitHub"}
      </Button>
      {errorMsg ? (
        <div className="text-xs text-red-600 max-w-xs text-right">
          {errorMsg}
        </div>
      ) : null}
    </div>
  );
}