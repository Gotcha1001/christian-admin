// import { v } from "convex/values";
// import { mutation, query } from "./_generated/server";

// export const createOrGet = mutation({
//   handler: async (ctx) => {
//     const identity = await ctx.auth.getUserIdentity();
//     if (!identity) throw new Error("Unauthorized");

//     const existing = await ctx.db
//       .query("users")
//       .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
//       .first();

//     if (existing) return existing;

//     // Use identity data from Clerk JWT claims (after adding custom claims)
//     const name = identity.name || "NA";
//     const email = identity.email || "";

//     const userId = await ctx.db.insert("users", {
//       clerkId: identity.subject,
//       name,
//       email,
//       credits: 2,
//     });

//     return await ctx.db.get(userId);
//   },
// });

// export const get = query({
//   handler: async (ctx) => {
//     const identity = await ctx.auth.getUserIdentity();
//     if (!identity) return null;

//     return await ctx.db
//       .query("users")
//       .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
//       .first();
//   },
// });
// convex/users.ts - UPDATED WITH ROLE MANAGEMENT

import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Create or get user (updated to require invite code for non-admins)
export const createOrGet = mutation({
  args: {
    inviteCode: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const existing = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (existing) return existing;

    // Check if this is the first user (make them admin)
    const userCount = await ctx.db.query("users").collect();
    const isFirstUser = userCount.length === 0;

    let role: "admin" | "user" = "user";
    let inviteCodeUsed: string | undefined;

    if (isFirstUser) {
      role = "admin";
    } else if (args.inviteCode) {
      // Validate invite code
      const invite = await ctx.db
        .query("inviteCodes")
        .withIndex("by_code", (q) => q.eq("code", args.inviteCode!))
        .first();

      if (!invite) {
        throw new Error("Invalid invite code");
      }

      if (!invite.isActive) {
        throw new Error("This invite code is no longer active");
      }

      // Increment use count
      await ctx.db.patch(invite._id, {
        usedCount: invite.usedCount + 1,
      });

      inviteCodeUsed = args.inviteCode;
    } else {
      throw new Error("An invite code is required to create an account");
    }

    // Create user
    const userId = await ctx.db.insert("users", {
      clerkId: identity.subject,
      name: identity.name || "Anonymous",
      email: identity.email || "",
      credits: 10,
      role,
      inviteCode: inviteCodeUsed,
      approvedAt: Date.now(),
    });

    return await ctx.db.get(userId);
  },
});
// Get current user
export const get = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    return user;
  },
});

// Check if user is admin
export const isAdmin = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return false;

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    return user?.role === "admin";
  },
});

// Get all users (admin only)
export const getAllUsers = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (currentUser?.role !== "admin") {
      throw new Error("Admin access required");
    }

    return await ctx.db.query("users").collect();
  },
});

// Promote user to admin (admin only)
export const promoteToAdmin = mutation({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (currentUser?.role !== "admin") {
      throw new Error("Admin access required");
    }

    await ctx.db.patch(args.userId, { role: "admin" });
  },
});
