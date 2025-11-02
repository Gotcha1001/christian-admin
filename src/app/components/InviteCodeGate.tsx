// src/app/components/InviteCodeGate.tsx - NEW FILE

"use client";

import { useContext } from "react";
import { UserDetailContext } from "../provider";
import InviteCodeModal from "./InviteCodeModal";
import { useUser } from "@clerk/nextjs";

export default function InviteCodeGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isSignedIn } = useUser();
  const { userDetail, needsInviteCode, setNeedsInviteCode } =
    useContext(UserDetailContext);

  // Show invite modal if user is signed in but needs invite code
  if (isSignedIn && needsInviteCode && !userDetail) {
    return (
      <InviteCodeModal
        onSuccess={() => {
          setNeedsInviteCode(false);
          window.location.reload();
        }}
      />
    );
  }

  return <>{children}</>;
}
