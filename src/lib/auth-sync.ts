import { auth, currentUser } from "@clerk/nextjs/server";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";

/**
 * Synchronizes the Clerk user with our MongoDB database.
 * Optimized: Only fetches full Clerk profile if the user record doesn't exist.
 * 
 * @param forcedRole - Optional role to force for new users
 */
export async function syncUser(forcedRole?: 'STAFF' | 'STUDENT') {
  const { userId } = await auth();
  
  if (!userId) return null;

  // 1. Quick check in DB using just the ID
  await connectToDatabase();
  let user = await User.findOne({ clerkId: userId });
  
  if (user) {
    // If a forcedRole is provided and it differs from the current role, update it
    if (forcedRole && user.role !== forcedRole) {
      user.role = forcedRole;
      await user.save();
    }
    return user;
  }

  // 2. ONLY if user doesn't exist, we do the slow network request to Clerk
  const clerkUser = await currentUser();
  if (!clerkUser) return null;

  // Determine role:
  let role: 'STAFF' | 'STUDENT' = 'STUDENT';
  
  if (forcedRole) {
    role = forcedRole;
  } else if (clerkUser.emailAddresses[0]?.emailAddress.includes('staff')) {
    role = 'STAFF';
  }
  
  user = await User.create({
    clerkId: userId,
    email: clerkUser.emailAddresses[0]?.emailAddress,
    name: `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim() || clerkUser.username || "Anonymous",
    role: role
  });
  
  return user;
}
