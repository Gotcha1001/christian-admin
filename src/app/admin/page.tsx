// // src/app/(dashboard)/admin/page.tsx - NEW FILE

// "use client";

// import { useState } from "react";
// import { useQuery, useMutation } from "convex/react";

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Badge } from "@/components/ui/badge";
// import { motion } from "framer-motion";
// import {
//   Shield,
//   UserPlus,
//   Key,
//   Copy,
//   Trash2,
//   Users,
//   CheckCircle,
//   XCircle,
//   Calendar,
//   Hash,
// } from "lucide-react";
// import { toast } from "sonner";
// import { useRouter } from "next/navigation";
// import { api } from "../../../convex/_generated/api";

// export default function AdminDashboard() {
//   const router = useRouter();
//   const currentUser = useQuery(api.users.get);
//   const isAdmin = useQuery(api.users.isAdmin);
//   const inviteCodes = useQuery(api.inviteCodes.getAll);
//   const allUsers = useQuery(api.users.getAllUsers);

//   const createInviteCode = useMutation(api.inviteCodes.create);
//   const deactivateCode = useMutation(api.inviteCodes.deactivate);
//   const deleteCode = useMutation(api.inviteCodes.remove);
//   const promoteUser = useMutation(api.users.promoteToAdmin);

//   const [description, setDescription] = useState("");
//   const [creating, setCreating] = useState(false);

//   // Redirect if not admin
//   if (isAdmin === false) {
//     router.push("/feed");
//     return null;
//   }

//   if (isAdmin === undefined) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <p className="text-purple-300">Loading...</p>
//       </div>
//     );
//   }

//   const handleCreateCode = async () => {
//     setCreating(true);
//     try {
//       const newCode = await createInviteCode({
//         description: description || undefined,
//       });
//       toast.success(`Invite code created: ${newCode?.code}`);
//       setDescription("");
//     } catch (err: unknown) {
//       const errorMessage =
//         err instanceof Error ? err.message : "Failed to create invite code";
//       toast.error(errorMessage);
//     } finally {
//       setCreating(false);
//     }
//   };

//   const copyToClipboard = (text: string) => {
//     navigator.clipboard.writeText(text);
//     toast.success("Copied to clipboard!");
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       className="container mx-auto p-6 min-h-screen"
//     >
//       <div className="max-w-7xl mx-auto space-y-8">
//         {/* Header */}
//         <div className="text-center">
//           <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-200 via-pink-200 to-purple-300 bg-clip-text text-transparent mb-3">
//             Admin Dashboard
//           </h1>
//           <p className="text-purple-300">Manage users and invite codes</p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           {/* Create Invite Code - FIXED SECTION */}
//           <Card className="bg-purple-900/20 border-purple-500/20">
//             <CardHeader>
//               <CardTitle className="text-2xl text-purple-100 flex items-center gap-2">
//                 <Key className="w-6 h-6" />
//                 Create Invite Code
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="description" className="text-purple-200">
//                   Description (Optional)
//                 </Label>
//                 <Input
//                   id="description"
//                   value={description}
//                   onChange={(e) => setDescription(e.target.value)}
//                   placeholder="E.g., For new team members"
//                   className="bg-purple-950/50 border-purple-500/30 text-purple-100 h-12"
//                 />
//               </div>
//               <Button
//                 onClick={handleCreateCode}
//                 disabled={creating}
//                 className="w-full bg-gradient-to-r from-purple-600 to-pink-600 h-12"
//               >
//                 <Key className="w-5 h-5 mr-2" />
//                 {creating ? "Creating..." : "Generate New Code"}
//               </Button>
//             </CardContent>
//           </Card>

//           {/* Stats */}
//           <Card className="bg-purple-900/20 border-purple-500/20">
//             <CardHeader>
//               <CardTitle className="text-2xl text-purple-100 flex items-center gap-2">
//                 <Users className="w-6 h-6" />
//                 Platform Statistics
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="bg-purple-950/50 p-4 rounded-lg">
//                   <p className="text-purple-400 text-sm">Total Users</p>
//                   <p className="text-3xl font-bold text-purple-100">
//                     {allUsers?.length || 0}
//                   </p>
//                 </div>
//                 <div className="bg-purple-950/50 p-4 rounded-lg">
//                   <p className="text-purple-400 text-sm">Admins</p>
//                   <p className="text-3xl font-bold text-purple-100">
//                     {allUsers?.filter((u) => u.role === "admin").length || 0}
//                   </p>
//                 </div>
//                 <div className="bg-purple-950/50 p-4 rounded-lg">
//                   <p className="text-purple-400 text-sm">Active Codes</p>
//                   <p className="text-3xl font-bold text-purple-100">
//                     {inviteCodes?.filter((c) => c.isActive).length || 0}
//                   </p>
//                 </div>
//                 <div className="bg-purple-950/50 p-4 rounded-lg">
//                   <p className="text-purple-400 text-sm">Total Codes</p>
//                   <p className="text-3xl font-bold text-purple-100">
//                     {inviteCodes?.length || 0}
//                   </p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Invite Codes List */}
//         <Card className="bg-purple-900/20 border-purple-500/20">
//           <CardHeader>
//             <CardTitle className="text-2xl text-purple-100">
//               Invite Codes
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               {inviteCodes?.length === 0 ? (
//                 <p className="text-purple-300 text-center py-8">
//                   No invite codes created yet
//                 </p>
//               ) : (
//                 inviteCodes?.map((code) => (
//                   <motion.div
//                     key={code._id}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     className="bg-purple-950/30 p-4 rounded-lg border border-purple-500/20"
//                   >
//                     <div className="flex items-start justify-between gap-4">
//                       <div className="flex-1 space-y-2">
//                         <div className="flex items-center gap-3">
//                           <code className="text-xl font-mono text-purple-100 bg-purple-950/50 px-3 py-1 rounded">
//                             {code.code}
//                           </code>
//                           <Button
//                             size="sm"
//                             variant="ghost"
//                             onClick={() => copyToClipboard(code.code)}
//                             className="text-purple-300"
//                           >
//                             <Copy className="w-4 h-4" />
//                           </Button>
//                           <Badge
//                             className={
//                               code.isActive
//                                 ? "bg-green-600/50"
//                                 : "bg-red-600/50"
//                             }
//                           >
//                             {code.isActive ? (
//                               <>
//                                 <CheckCircle className="w-3 h-3 mr-1" />
//                                 Active
//                               </>
//                             ) : (
//                               <>
//                                 <XCircle className="w-3 h-3 mr-1" />
//                                 Inactive
//                               </>
//                             )}
//                           </Badge>
//                         </div>

//                         {code.description && (
//                           <p className="text-purple-300 text-sm">
//                             {code.description}
//                           </p>
//                         )}
//                       </div>

//                       <div className="flex gap-2">
//                         {code.isActive && (
//                           <Button
//                             size="sm"
//                             variant="outline"
//                             onClick={() =>
//                               deactivateCode({ inviteId: code._id })
//                             }
//                             className="border-purple-500/30 text-purple-300"
//                           >
//                             Deactivate
//                           </Button>
//                         )}
//                         <Button
//                           size="sm"
//                           variant="ghost"
//                           onClick={() => deleteCode({ inviteId: code._id })}
//                           className="text-red-400"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </Button>
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         {/* Users List */}
//         <Card className="bg-purple-900/20 border-purple-500/20">
//           <CardHeader>
//             <CardTitle className="text-2xl text-purple-100">
//               All Users
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               {allUsers?.map((user) => (
//                 <div
//                   key={user._id}
//                   className="bg-purple-950/30 p-4 rounded-lg border border-purple-500/20 flex items-center justify-between"
//                 >
//                   <div>
//                     <p className="text-purple-100 font-medium">{user.name}</p>
//                     <p className="text-purple-400 text-sm">{user.email}</p>
//                   </div>
//                   <div className="flex items-center gap-3">
//                     <Badge
//                       className={
//                         user.role === "admin"
//                           ? "bg-yellow-600/50"
//                           : "bg-blue-600/50"
//                       }
//                     >
//                       <Shield className="w-3 h-3 mr-1" />
//                       {user.role}
//                     </Badge>
//                     {user.role !== "admin" &&
//                       user.clerkId !== currentUser?.clerkId && (
//                         <Button
//                           size="sm"
//                           onClick={() => promoteUser({ userId: user._id })}
//                           className="bg-gradient-to-r from-purple-600 to-pink-600"
//                         >
//                           <UserPlus className="w-4 h-4 mr-1" />
//                           Promote
//                         </Button>
//                       )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </motion.div>
//   );
// }
// src/app/(dashboard)/admin/page.tsx - ENHANCED VERSION

// app/admin/page.tsx
// app/admin/page.tsx
"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import {
  Shield,
  UserPlus,
  Key,
  Copy,
  Trash2,
  Users,
  CheckCircle,
  XCircle,
  Building2,
  Eye,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { api } from "../../../convex/_generated/api";
import type { Id } from "../../../convex/_generated/dataModel";
import { getCategoryLabel } from "@/constants/businessCategories";

/* -------------------------------------------------
   RE-USE THE SAME FORM THAT NORMAL USERS USE
   ------------------------------------------------- */
import CreateBusinessForm from "@/app/components/CreateBusinessForm";

/* -------------------------------------------------
   MAIN ADMIN PAGE
   ------------------------------------------------- */
export default function AdminDashboard() {
  const router = useRouter();

  const currentUser = useQuery(api.users.get);
  const isAdmin = useQuery(api.users.isAdmin);
  const inviteCodes = useQuery(api.inviteCodes.getAll);
  const allUsers = useQuery(api.users.getAllUsers);
  const allBusinesses = useQuery(api.businesses.getAllBusinesses);

  const createInviteCode = useMutation(api.inviteCodes.create);
  const deactivateCode = useMutation(api.inviteCodes.deactivate);
  const deleteCode = useMutation(api.inviteCodes.remove);
  const promoteUser = useMutation(api.users.promoteToAdmin);
  const deleteBusiness = useMutation(api.businesses.deleteBusiness);
  const adminCreateBusiness = useMutation(api.businesses.adminCreate);

  const [description, setDescription] = useState("");
  const [creatingCode, setCreatingCode] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "codes" | "users" | "businesses" | "create"
  >("codes");

  // -----------------------------------------------------------------
  // REDIRECT NON-ADMINS
  // -----------------------------------------------------------------
  if (isAdmin === false) {
    router.push("/feed");
    return null;
  }
  if (isAdmin === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-purple-300">Loading...</p>
      </div>
    );
  }

  // -----------------------------------------------------------------
  // INVITE CODE HANDLERS
  // -----------------------------------------------------------------
  const handleCreateCode = async () => {
    setCreatingCode(true);
    try {
      const newCode = await createInviteCode({
        description: description || undefined,
      });
      toast.success(`Invite code created: ${newCode?.code}`);
      setDescription("");
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to create invite code";
      toast.error(msg);
    } finally {
      setCreatingCode(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const handleDeleteBusiness = async (businessId: Id<"businesses">) => {
    if (!confirm("Are you sure you want to delete this business?")) return;
    try {
      await deleteBusiness({ id: businessId });
      toast.success("Business deleted");
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to delete business";
      toast.error(msg);
    }
  };

  // -----------------------------------------------------------------
  // ADMIN CREATE BUSINESS CALLBACK – typed with Convex args
  // -----------------------------------------------------------------
  const onAdminCreate = async (payload: unknown) => {
    try {
      const data = payload as Parameters<typeof adminCreateBusiness>[0];
      await adminCreateBusiness({
        ...data,
        assignToUserId: undefined, // admin owns it
      });
      toast.success("Business created successfully!");
      router.refresh();
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to create business";
      toast.error(msg);
    }
  };

  // -----------------------------------------------------------------
  // RENDER
  // -----------------------------------------------------------------
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto p-6 min-h-screen"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-200 via-pink-200 to-purple-300 bg-clip-text text-transparent mb-3">
            Admin Dashboard
          </h1>
          <p className="text-purple-300">
            Manage users, invite codes, and businesses
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: "Total Users", value: allUsers?.length ?? 0 },
            {
              label: "Admins",
              value: allUsers?.filter((u) => u.role === "admin").length ?? 0,
            },
            {
              label: "Active Codes",
              value: inviteCodes?.filter((c) => c.isActive).length ?? 0,
            },
            { label: "Businesses", value: allBusinesses?.length ?? 0 },
          ].map((s, i) => (
            <Card key={i} className="bg-purple-900/20 border-purple-500/20">
              <CardContent className="p-6 text-center">
                <p className="text-purple-400 text-sm mb-2">{s.label}</p>
                <p className="text-4xl font-bold text-purple-100">{s.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-purple-500/20">
          {[
            { key: "codes", icon: Key, label: "Invite Codes" },
            { key: "users", icon: Users, label: "Users" },
            { key: "businesses", icon: Building2, label: "Businesses" },
            { key: "create", icon: Plus, label: "Create Business" },
          ].map((t) => (
            <Button
              key={t.key}
              variant="ghost"
              onClick={() => setActiveTab(t.key as typeof activeTab)}
              className={`${
                activeTab === t.key
                  ? "border-b-2 border-purple-400 text-purple-100"
                  : "text-purple-300"
              } rounded-none`}
            >
              <t.icon className="w-4 h-4 mr-2" />
              {t.label}
            </Button>
          ))}
        </div>

        {/* ------------------- TAB CONTENT ------------------- */}
        {activeTab === "codes" && (
          <div className="space-y-6">
            {/* Create Code */}
            <Card className="bg-purple-900/20 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-100 flex items-center gap-2">
                  <Key className="w-6 h-6" />
                  Create Invite Code
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="desc" className="text-purple-200">
                    Description (Optional)
                  </Label>
                  <Input
                    id="desc"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g. For new team members"
                    className="bg-purple-950/50 border-purple-500/30 text-purple-100 h-12"
                  />
                </div>
                <Button
                  onClick={handleCreateCode}
                  disabled={creatingCode}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 h-12"
                >
                  <Key className="w-5 h-5 mr-2" />
                  {creatingCode ? "Creating..." : "Generate New Code"}
                </Button>
              </CardContent>
            </Card>

            {/* List */}
            <Card className="bg-purple-900/20 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-100">
                  Invite Codes
                </CardTitle>
              </CardHeader>
              <CardContent>
                {inviteCodes?.length === 0 ? (
                  <p className="text-purple-300 text-center py-8">
                    No invite codes created yet
                  </p>
                ) : (
                  <div className="space-y-3">
                    {inviteCodes?.map((code) => (
                      <motion.div
                        key={code._id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-purple-950/30 p-4 rounded-lg border border-purple-500/20"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-3">
                              <code className="text-xl font-mono text-purple-100 bg-purple-950/50 px-3 py-1 rounded">
                                {code.code}
                              </code>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => copyToClipboard(code.code)}
                                className="text-purple-300"
                              >
                                <Copy className="w-4 h-4" />
                              </Button>
                              <Badge
                                className={
                                  code.isActive
                                    ? "bg-green-600/50"
                                    : "bg-red-600/50"
                                }
                              >
                                {code.isActive ? (
                                  <>
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Active
                                  </>
                                ) : (
                                  <>
                                    <XCircle className="w-3 h-3 mr-1" />
                                    Inactive
                                  </>
                                )}
                              </Badge>
                            </div>
                            {code.description && (
                              <p className="text-purple-300 text-sm">
                                {code.description}
                              </p>
                            )}
                            <p className="text-purple-400 text-xs">
                              Used: {code.usedCount} times
                            </p>
                          </div>
                          <div className="flex gap-2">
                            {code.isActive && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  deactivateCode({ inviteId: code._id })
                                }
                                className="border-purple-500/30 text-purple-300"
                              >
                                Deactivate
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteCode({ inviteId: code._id })}
                              className="text-red-400"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "users" && (
          <Card className="bg-purple-900/20 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-2xl text-purple-100">
                All Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {allUsers?.map((user) => (
                  <div
                    key={user._id}
                    className="bg-purple-950/30 p-4 rounded-lg border border-purple-500/20 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-purple-100 font-medium">{user.name}</p>
                      <p className="text-purple-400 text-sm">{user.email}</p>
                      {user.inviteCode && (
                        <p className="text-purple-500 text-xs mt-1">
                          Invited with: {user.inviteCode}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        className={
                          user.role === "admin"
                            ? "bg-yellow-600/50"
                            : "bg-blue-600/50"
                        }
                      >
                        <Shield className="w-3 h-3 mr-1" />
                        {user.role}
                      </Badge>
                      {user.role !== "admin" &&
                        user.clerkId !== currentUser?.clerkId && (
                          <Button
                            size="sm"
                            onClick={() => promoteUser({ userId: user._id })}
                            className="bg-gradient-to-r from-purple-600 to-pink-600"
                          >
                            <UserPlus className="w-4 h-4 mr-1" />
                            Promote
                          </Button>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "businesses" && (
          <Card className="bg-purple-900/20 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-2xl text-purple-100">
                All Businesses
              </CardTitle>
            </CardHeader>
            <CardContent>
              {allBusinesses?.length === 0 ? (
                <p className="text-purple-300 text-center py-8">
                  No businesses created yet
                </p>
              ) : (
                <div className="space-y-3">
                  {allBusinesses?.map((business) => (
                    <div
                      key={business._id}
                      className="bg-purple-950/30 p-4 rounded-lg border border-purple-500/20"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex gap-4 flex-1">
                          {business.logoUrl && (
                            <img
                              src={business.logoUrl}
                              alt={business.name}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                          )}
                          <div className="flex-1">
                            <h4 className="text-purple-100 font-semibold text-lg">
                              {business.name}
                            </h4>
                            <p className="text-purple-300 text-sm line-clamp-2">
                              {business.description}
                            </p>
                            <div className="flex gap-2 mt-2">
                              <Badge className="bg-purple-600/50">
                                {getCategoryLabel(business.type)}
                              </Badge>
                              <Badge className="bg-blue-600/50">
                                {business.likes ?? 0} likes
                              </Badge>
                              <Badge className="bg-green-600/50">
                                {business.products?.length ?? 0} products
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              router.push(`/business/${business.slug}`)
                            }
                            className="border-purple-500/30 text-purple-300"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteBusiness(business._id)}
                            className="text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* ------------------- CREATE BUSINESS TAB ------------------- */}
        {activeTab === "create" && (
          <Card className="bg-purple-900/20 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-2xl text-purple-100 flex items-center gap-2">
                <Plus className="w-6 h-6" />
                Create New Business (Admin)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CreateBusinessForm
                onSubmit={onAdminCreate}
                submitLabel="Create Business (Admin)"
              />
            </CardContent>
          </Card>
        )}
      </div>
    </motion.div>
  );
}
