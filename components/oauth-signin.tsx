"use client";

import { signIn } from "next-auth/react";
import { SiGoogle, SiFacebook } from "@icons-pack/react-simple-icons";
import { Button } from "@/components/ui/button";

export function OAuthSignIn() {
  const handleGoogleSignIn = async () => {
    await signIn("google", { callbackUrl: "/" });
  };

  const handleFacebookSignIn = async () => {
    await signIn("facebook", { callbackUrl: "/" });
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Button
          variant="outline"
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full"
        >
          <SiGoogle className="mr-2 h-4 w-4" />
          Continue with Google
        </Button>

        <Button
          variant="outline"
          type="button"
          onClick={handleFacebookSignIn}
          className="w-full"
        >
          <SiFacebook className="mr-2 h-4 w-4" />
          Continue with Facebook
        </Button>
      </div>
    </div>
  );
}
