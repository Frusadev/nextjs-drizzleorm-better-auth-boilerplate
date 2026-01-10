"use client";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useState } from "react";
import { Icons } from "./auth-icons";
import { ComponentProps } from "react";

type SocialProvider = "github" | "google";

interface SocialLoginProps extends ComponentProps<"div"> {
  providers?: SocialProvider[];
}

export function SocialLogin({ providers = ["github", "google"], className, ...props }: SocialLoginProps) {
  const [isLoading, setIsLoading] = useState<SocialProvider | null>(null);

  const handleSocialLogin = async (provider: SocialProvider) => {
    setIsLoading(provider);
    try {
      await authClient.signIn.social({
        provider,
        callbackURL: "/app",
      }, {
        onError: (ctx) => {
          toast.error(ctx.error.message);
          setIsLoading(null);
        },
      });
    } catch (error) {
      toast.error("An error occurred. Please try again.");
      setIsLoading(null);
    }
  };

  return (
    <div className={`grid grid-cols-2 gap-4 ${className}`} {...props}>
      {providers.includes("github") && (
        <Button
          variant="outline"
          onClick={() => handleSocialLogin("github")}
          disabled={!!isLoading}
        >
          {isLoading === "github" ? (
            <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Icons.gitHub className="mr-2 h-4 w-4" />
          )}
          Github
        </Button>
      )}
      
      {providers.includes("google") && (
        <Button
          variant="outline"
          onClick={() => handleSocialLogin("google")}
          disabled={!!isLoading}
        >
          {isLoading === "google" ? (
            <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Icons.google className="mr-2 h-4 w-4" />
          )}
          Google
        </Button>
      )}
    </div>
  );
}
