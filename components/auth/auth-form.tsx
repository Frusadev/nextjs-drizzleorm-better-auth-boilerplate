"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState } from "react";
import { MagicLinkSignIn } from "./magic-link-form"; // Ensure this export exists
import { PasswordSignInForm } from "./password-signin-form";
import { PasswordSignUpForm } from "./password-signup-form";
import { SocialLogin } from "./social-login";
import { Button } from "@/components/ui/button";

interface AuthFormProps {
    title?: string;
    description?: string;
    showSocial?: boolean;
    view?: "login" | "register";
    footerText?: React.ReactNode;
}

export function AuthForm({ 
    title = "Welcome back", 
    description,
    showSocial = true,
    view = "login",
    footerText
}: AuthFormProps) {
  const [loginMethod, setLoginMethod] = useState<"password" | "magic-link">("password");

  const defaultDescription = view === "login" 
    ? "Sign in to your account to continue" 
    : "Enter your information to create an account";

  return (
    <Card className="border-border/50 shadow-xl bg-card/50 backdrop-blur-sm max-w-md mx-auto">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-bold tracking-tight">
          {title}
        </CardTitle>
        <CardDescription>
          {description || defaultDescription}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {showSocial && <SocialLogin providers={["github", "google"]} />}
        
        {showSocial && (
            <div className="relative">
            <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                Or continue with
                </span>
            </div>
            </div>
        )}
        
        {view === "login" ? (
          <>
            {loginMethod === "password" ? <PasswordSignInForm /> : <MagicLinkSignIn />}
            
            <Button 
                variant="link" 
                className="w-full text-muted-foreground mt-2"
                size="sm"
                onClick={() => setLoginMethod(loginMethod === "password" ? "magic-link" : "password")}
            >
                {loginMethod === "password" ? "Sign in with Magic Link" : "Sign in with Password"}
            </Button>
          </>
        ) : (
          <PasswordSignUpForm />
        )}

      </CardContent>
      {footerText && (
          <CardFooter className="flex flex-col gap-2 text-center text-sm text-muted-foreground">
            {footerText}
          </CardFooter>
      )}
    </Card>
  );
}
