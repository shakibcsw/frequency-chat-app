import SignIn from "@/components/sign-in";
import { Suspense } from "react";

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center">Loading...</div>}>
      <SignIn />
    </Suspense>
  );
}
