"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { Mail, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface EmailSignInProps {
  isLoading?: boolean;
}

export function MagicLinkSignIn({ isLoading: externalLoading }: EmailSignInProps) {
  const [email, setEmail] = useState("");
  const [isInternalLoading, setIsInternalLoading] = useState(false);

  const isLoading = externalLoading || isInternalLoading;

  const handleMagicLinkLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsInternalLoading(true);
    try {
      await authClient.signIn.magicLink({
        email,
        callbackURL: "/app",
      }, {
        onRequest: () => {
          toast.success("Magic link sent! Check your email.");
           // Keep loading state true or reset depending on UX preference.
           // Usually we want to stop spinning so user knows it's done.
          setIsInternalLoading(false);
        },
        onError: (ctx) => {
          toast.error(ctx.error.message);
          setIsInternalLoading(false);
        },
      });
    } catch {
      toast.error("An error occurred. Please try again.");
      setIsInternalLoading(false);
    }
  };

  return (
    <form onSubmit={handleMagicLinkLogin}>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="m@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isLoading}
        />
      </div>
      <Button className="w-full mt-4" type="submit" disabled={isLoading}>
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Mail className="mr-2 h-4 w-4" />
        )}
        Sign in with Email
      </Button>
    </form>
  );
}
