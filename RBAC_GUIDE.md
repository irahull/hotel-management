# Hotel Management System - Role-Based Access Control (RBAC)

## 📋 System Overview

Your hotel management application now includes a complete **Role-Based Access Control (RBAC)** system with two primary roles:

### User Roles

#### 👤 Regular User (Default)
- Browse available rooms
- Make room bookings
- View personal bookings
- Manage profile settings
- Access user dashboard

#### 🔑 Admin User
- Everything a regular user can do, PLUS:
- Access admin panel
- Add, edit, and delete rooms
- View all bookings and change their status
- Manage all users and their roles
- Manage media gallery
- View admin dashboard with statistics

---

## 🚀 Quick Start

### Step 1: Create First User
1. Visit `/signup`
2. Fill in details (name, email, password)
3. Click "Sign Up"

### Step 2: Promote to Admin
Run this command in your project root:

```bash
# Make the user an admin
npx ts-node scripts/make-admin.ts your-email@example.com
```

**Example:**
```bash
npx ts-node scripts/make-admin.ts admin@hotelapp.com
✅ User admin@hotelapp.com has been promoted to admin
```

### Step 3: Login & Access Admin Panel
1. Go to `/login`
2. Enter your email and password
3. After login, visit `/admin`
4. You should see the admin dashboard!

---

## 🎯 Access Rules

### Public Routes (No Auth Required)
```
/                    Homepage
/rooms              Browse rooms
/rooms/[id]         Room details
/about              About page
/contact            Contact page
/login              Login page
/signup             Sign up page
```

### Protected User Routes (Login Required)
```
/dashboard          User dashboard
/profile            Profile settings
/bookings           My bookings
```

### Admin Routes (Login + Admin Role Required)
```
/admin               Dashboard
/admin/rooms         Room list
/admin/rooms/add     Add new room
/admin/rooms/[id]    View room details
/admin/rooms/[id]/edit   Edit room
/admin/bookings      All bookings
/admin/bookings/[id] Booking details
/admin/users         User management
/admin/users/[id]    User details
/admin/gallery       Image management
/admin/settings      Admin settings & user role management
```

---

## 🔐 How It Works

### Authentication Flow
```
User Signs Up
    ↓
Role = "user" (default)
    ↓
Admin Promotes them
    ↓
User Logs In
    ↓
JWT Token includes role
    ↓
SessionProvider stores role in session
    ↓
Middleware checks role for protected routes
```

### Authorization Checks

#### Middleware Level (`middleware.ts`)
- Checks JWT token for admin routes
- Redirects non-admins to home `/`
- Redirects unauthenticated users to `/login`

#### API Level (route handlers)
- All admin operations verify `isAdmin()` before execution
- Returns 403 Forbidden if user is not admin
- Returns 401 Unauthorized if not logged in

#### Component Level (React components)
- Admin layout checks session role
- Redirects non-admins to home
- Shows loading state while verifying

---

## 👥 Managing User Roles

### Via Admin Settings UI
Most convenient method for managing roles:

1. Login as admin
2. Go to `/admin/settings`
3. See all users with their current roles
4. Click "Make Admin" to promote a user
5. Click "Remove Admin" to demote a user

### Via CLI Script
For automated or command-line tools:

```bash
npx ts-node scripts/make-admin.ts email@example.com
```

### Via Direct Database
For database administrators:

```bash
# MongoDB
db.users.updateOne(
  { email: "user@example.com" },
  { $set: { role: "admin" } }
)
```

---

## 📝 Example Workflows

### Workflow 1: Basic Booking (Regular User)
```
1. User signs up → role = "user"
2. User browses rooms at /rooms
3. User clicks "Book Now" on a room
4. User fills in dates and guests
5. User completes Payment
6. Booking saved with user ID
7. User views booking at /dashboard or /bookings
```

### Workflow 2: Adding Rooms (Admin Only)
```
1. Admin logs in (after promotion)
2. Visits /admin/rooms
3. Clicks "+ Add New Room"
4. Fills in room details (name, price, capacity, amenities, image)
5. Clicks "Create Room"
6. Room saved to database
✅ Regular users can now see this room
```

### Workflow 3: Managing Bookings (Admin Only)
```
1. Admin goes to /admin/bookings
2. Filters bookings by status (pending, confirmed, etc)
3. Clicks a booking to view details
4. Changes status from "pending" to "confirmed"
5. System updates booking in database
✅ User can see updated status in their /bookings
```

---

## 🛡️ Security Features

### ✅ Protection Layers
1. **JWT Tokens** - Session secured with JWT
2. **Middleware** - Server-side route protection
3. **API Authorization** - Back-end endpoint checks
4. **Type Safety** - TypeScript ensures role types
5. **Database Validation** - Mongoose schema validates role enum

### ✅ Checks in Place
- Users can't access `/admin` if not logged in
- Users can't access `/admin` if logged in but not admin
- Users can't call admin APIs even if they guess the URL
- Non-admin attempts return 403 Forbidden
- Admin operations logged automatically

---

## 🔄 Session & Token Information

### JWT Payload
```json
{
  "id": "user_id_string",
  "email": "user@example.com",
  "name": "User Name",
  "role": "admin"  // or "user"
}
```

### Session Properties
```javascript
session.user = {
  id: "...",
  email: "...",
  name: "...",
  role: "admin"  // ← includes role
}
```

---

## 🧪 Testing the System

### Test as Regular User
```bash
1. Sign up: user@example.com / password123
2. Try to visit /admin → Should redirect to home
3. Try to add room → Should get 403 error
4. Can visit /dashboard → Works ✅
```

### Test as Admin
```bash
1. Sign up: admin@example.com / password123
2. Run: npx ts-node scripts/make-admin.ts admin@example.com
3. Log in
4. Visit /admin → Shows admin Dashboard ✅
5. Add a room → Works ✅
6. Delete a room → Works ✅
7. Manage users → Works ✅
```

### Test Permission Denied
```bash
1. Login as regular user
2. Try to access /api/rooms/123 with PUT/POST → 403 Forbidden ✅
3. Try to visit /admin/settings → Redirects to home ✅
```

---

## 📦 Files Modified/Created

### Core Files Updated
- `lib/models/User.ts` - Added role and isActive fields
- `app/api/auth/[...nextauth]/route.ts` - Include role in session
- `middleware.ts` - NEW: Route protection
- `lib/auth.ts` - NEW: Helper functions

### Admin Pages Created
- `app/(admin)/admin/layout.tsx` - Admin sidebar layout
- `app/(admin)/admin/page.tsx` - Dashboard
- `app/(admin)/admin/rooms/*` - Room management
- `app/(admin)/admin/bookings/*` - Booking management
- `app/(admin)/admin/users/*` - User management
- `app/(admin)/admin/gallery/*` - Gallery management
- `app/(admin)/admin/settings/page.tsx` - NEW: User role management

### API Routes
- `app/api/users/[id]/role/route.ts` - NEW: Role management endpoint

### Scripts
- `scripts/make-admin.ts` - NEW: CLI tool for promoting users

---

## ⚡ Performance Notes

- Middleware runs on every request (optimized with matcher pattern)
- Admin routes check role via JWT token (no database hit)
- Session updates on login only (no continuous checks)
- API operations verify once before execution

---

## 🐛 Troubleshooting

### Issue: "Can't access /admin"
**Solution:** 
1. Make sure you're logged in → check `/dashboard`
2. Check your role → run `mongo` and query the user
3. Promote to admin using the script or /admin/settings

### Issue: "API returns 403"
**Solution:** You're making an admin operation as non-admin
- Solution 1: Login as admin first
- Solution 2: Use /admin/settings to change your role

### Issue: "Middleware not protecting routes"
**Solution:** Ensure `middleware.ts` is in root project folder, not in app/

### Issue: Role not updating in real time
**Solution:** Roles update on next login. For instant update, logout and login again.

---

## 📚 Code Examples

### How to Check Role in a Component
```typescript
"use client";
import { useSession } from "next-auth/react";

export default function MyComponent() {
  const { data: session } = useSession();
  const isAdmin = (session?.user as any)?.role === "admin";
  
  return isAdmin ? <div>Admin content</div> : <div>User content</div>;
}
```

### How to Check Role in an API Route
```typescript
import { isAdmin } from "@/lib/auth";

export async function POST(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  // Do admin operation
}
```

### How to Manually Update Role (MongoDB)
```bash
mongo
use hotel_db
db.users.updateOne({ email: "user@example.com" }, { $set: { role: "admin" } })
```

---

## 🎓 Learning Resources

- NextAuth.js Docs: https://next-auth.js.org
- Next.js Middleware: https://nextjs.org/docs/app/building-your-application/routing/middleware
- JWT Tokens: https://jwt.io
- MongoDB Role-based Access: https://www.mongodb.com/docs/manual/security/

---

Need help? Check the actual `/admin/settings` page in your app to manage users! 🚀
