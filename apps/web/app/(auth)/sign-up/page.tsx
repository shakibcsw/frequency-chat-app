import SignUp from "@/components/sign-up";
import { Suspense } from "react";

export default function SignUpPage() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center">Loading...</div>}>
      <SignUp />
    </Suspense>
  );
}
