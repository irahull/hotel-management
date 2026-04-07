# Quick Reference Card - Role-Based Management

## 🔐 Making Your First Admin (Pick One Method)

### Method 1: Command Line (Recommended)
```bash
npx ts-node scripts/make-admin.ts admin@example.com
```

### Method 2: Via Admin Panel
1. Sign up with first user
2. Make them admin via CLI
3. Login and go to `/admin/settings`
4. Promote other users from there

### Method 3: Direct Database
```bash
mongo
use hotel_db
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```

---

## 📍 User Access by Role

| Feature | Regular User | Admin |
|---------|:----:|:-----:|
| Browse Rooms | ✅ | ✅ |
| Book Rooms | ✅ | ✅ |
| View My Bookings | ✅ | ✅ |
| Access Dashboard | ✅ | ✅ |
| **Add Rooms** | ❌ | ✅ |
| **Edit Rooms** | ❌ | ✅ |
| **Delete Rooms** | ❌ | ✅ |
| **View All Bookings** | ❌ | ✅ |
| **Change Booking Status** | ❌ | ✅ |
| **View All Users** | ❌ | ✅ |
| **Manage User Roles** | ❌ | ✅ |
| **Access /admin** | ❌ | ✅ |

---

## 🛣️ Routes Overview

### Public (No Login)
```
GET  /                      Home
GET  /rooms                 Browse rooms
GET  /rooms/[id]            Room details
GET  /about, /contact       Info pages
GET  /login                 Login page
POST /api/auth/login        Login API
GET  /signup                Sign up page
POST /api/auth/register     Register API
```

### Protected - Users Only
```
GET  /dashboard             User dashboard
GET  /profile               User profile
PUT  /api/users/me          Update profile
GET  /bookings              My bookings
```

### Protected - Admins Only
```
GET  /admin                 Admin dashboard
GET  /admin/rooms           Room list
POST /api/rooms             Create room
GET  /admin/rooms/add       Add room form
GET  /admin/rooms/[id]/edit Edit room form
PUT  /api/rooms/[id]        Update room
DELETE /api/rooms/[id]      Delete room
GET  /admin/bookings        All bookings
PUT  /api/bookings/[id]     Update booking status
DELETE /api/users/[id]      Delete user
GET  /admin/settings        Role management
PUT  /api/users/[id]/role   Change user role
```

---

## 🔍 Testing Locally

### Test #1: Regular User Access
```bash
1. npm run dev
2. Go to http://localhost:3000
3. Sign up with: test@example.com / password123
4. Try to visit http://localhost:3000/admin
   ➜ Should redirect to home ✅
```

### Test #2: Admin Access
```bash
1. Keep user from Test #1
2. Open new terminal
3. npx ts-node scripts/make-admin.ts test@example.com
4. Go back to http://localhost:3000
5. Log out and log back in
6. Visit http://localhost:3000/admin
   ➜ Should show dashboard ✅
7. Click "Rooms" → Add a room
   ➜ Should work ✅
```

### Test #3: Permission Denied
```bash
1. Sign up new user: user2@example.com (stays as "user")
2. As user2, try to call: curl -X POST http://localhost:3000/api/rooms
   ➜ Should return 403 Forbidden ✅
```

---

## 🧬 File Changes Summary

### New Files
```
middleware.ts
lib/auth.ts
scripts/make-admin.ts
app/(admin)/admin/settings/page.tsx
app/api/users/[id]/role/route.ts
RBAC_GUIDE.md
RBAC_SETUP.md
RBAC_SUMMARY.md
```

### Modified Files
```
lib/models/User.ts              ← Added role field
app/api/auth/.../route.ts       ← Include role in session
app/(admin)/admin/layout.tsx    ← Check admin role
```

---

## ⚡ How It Works (Technical)

### Authentication Flow
```
User Signs Up
    ↓
User document created with role: "user"
    ↓
User Logs In
    ↓
JWT token created with: { id, email, name, role }
    ↓
SessionProvider stores in session.user
```

### Authorization Flow
```
Request to /admin/rooms/add (POST)
    ↓
Middleware checks JWT token → verifies role
    ↓
If role !== "admin" → redirect to home
    ↓
If role === "admin" → proceed
    ↓
API endpoint calls isAdmin()
    ↓
If not admin → return 403
    ↓
If admin → create room in database
```

---

## 🎯 Common Tasks

### Promote User to Admin
```bash
Option A: Via CLI
npx ts-node scripts/make-admin.ts user@example.com

Option B: Via UI (if logged in as admin)
1. Go to /admin/settings
2. Find user in list
3. Click "Make Admin"

Option C: Via Database
db.users.updateOne({ email: "..." }, { $set: { role: "admin" } })
```

### Demote Admin to Regular User
```bash
Via UI (logged in as admin):
1. Go to /admin/settings
2. Find user with "ADMIN" badge
3. Click "Remove Admin"
```

### Add a New Room
```bash
1. Login as admin
2. Go to /admin/rooms
3. Click "+ Add New Room"
4. Fill in details (name, price, capacity, etc)
5. Click "Create Room"
6. Room appears in /rooms for all users
```

### Change Booking Status
```bash
1. Login as admin
2. Go to /admin/bookings
3. Click on a booking
4. Click "Mark as confirmed" (or any status)
5. User sees updated status in /bookings
```

### Manage User Accounts
```bash
1. Login as admin
2. Go to /admin/users
3. View all users and their bookings
4. Click on user for details
5. Click "Delete User" to remove account
```

---

## ⚠️ Important Notes

1. **Roles are Case-Sensitive**: Use lowercase "admin" and "user"
2. **Session Updates on Login**: Role changes take effect after user logs in again
3. **First Admin Must Be Created Manually**: Use the script or database
4. **Middleware Runs on Every Request**: Optimized pattern in `middleware.ts`
5. **API Errors**: Non-admins get **403 Forbidden** on admin operations
6. **Type Safety**: Full TypeScript types throughout

---

## 🚨 Troubleshooting

| Problem | Solution |
|---------|----------|
| Can't access /admin | 1. Check if logged in (visit /dashboard) 2. Check role (must be "admin") 3. Logout/login to refresh session |
| API returns 403 | User is not admin. Promote them using the above methods |
| Can't run make-admin script | Ensure MongoDB is running and MONGODB_URI is set |
| Middleware not working | Check middleware.ts is in project root, not in app/ folder |
| Role not updating | Logout and login again to refresh session |

---

## 📞 Quick Links

- **Admin Settings**: `/admin/settings`
- **Add Room**: `/admin/rooms/add`
- **Manage Users**: `/admin/users`
- **Full Guide**: Read `RBAC_GUIDE.md`
- **Setup Help**: Read `RBAC_SETUP.md`

---

**That's it! You now have a complete role-based access control system.** 🎉
