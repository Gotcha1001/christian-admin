// src/app/components/InviteCodeModal.tsx - FIXED
"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Lock, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";

export default function InviteCodeModal({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const [code, setCode] = useState("");
  const [validating, setValidating] = useState(false);

  const createOrGetUser = useMutation(api.users.createOrGet);
  const validateCode = useQuery(
    api.inviteCodes.validate,
    code.length >= 6 ? { code: code.toUpperCase() } : "skip"
  );

  const handleSubmit = async () => {
    if (!code) {
      toast.error("Please enter an invite code");
      return;
    }

    setValidating(true);
    try {
      await createOrGetUser({ inviteCode: code.toUpperCase() });
      toast.success("Account created successfully!");
      onSuccess();
    } catch (err: unknown) {
      // FIXED: Changed from 'any' to 'unknown' and added proper type checking
      const errorMessage =
        err instanceof Error ? err.message : "Invalid invite code";
      toast.error(errorMessage);
    } finally {
      setValidating(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}>
        <Card className="bg-purple-900/90 border-purple-500/30 max-w-md w-full">
          <CardHeader>
            <CardTitle className="text-2xl text-purple-100 flex items-center gap-2">
              <Lock className="w-6 h-6" />
              Invite Code Required
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-purple-300">
              This platform is invite-only. Please enter your invite code to
              continue.
            </p>
            <div className="space-y-2">
              <Label htmlFor="code" className="text-purple-200">
                Invite Code
              </Label>
              <Input
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="XXXXXXXX"
                className="bg-purple-950/50 border-purple-500/30 text-purple-100 h-12 text-center text-lg tracking-wider font-mono"
                maxLength={8}
              />

              {/* Validation feedback */}
              {/* Validation feedback - FIXED: Removed usesRemaining */}
              {code.length >= 6 && validateCode !== undefined && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-sm"
                >
                  {validateCode.valid ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-green-400">
                        {validateCode.message}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-400" />
                      <span className="text-red-400">
                        {validateCode.message}
                      </span>
                    </>
                  )}
                </motion.div>
              )}
            </div>
            <Button
              onClick={handleSubmit}
              disabled={validating || !validateCode?.valid}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 h-12 text-lg"
            >
              {validating ? "Verifying..." : "Continue"}
            </Button>
            <p className="text-sm text-purple-400 text-center">
              Don&apos;t have an invite code? Contact the platform
              administrator.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
