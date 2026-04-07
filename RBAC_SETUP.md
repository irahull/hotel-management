# Role-Based Access Control Setup Guide

## Overview
Your hotel management system now has a role-based access control system with two main roles:
- **User**: Can browse rooms, make bookings, view their bookings
- **Admin**: Full access to admin panel, can add/edit/delete rooms, manage bookings and users

## Making Your First Admin User

After signing up a user account, you can make them an admin using one of these methods:

### Method 1: Using the Setup Script (Recommended)

```bash
# Make a user admin
npx ts-node scripts/make-admin.ts admin@example.com

# Example output:
# ✅ User admin@example.com has been promoted to admin
```

### Method 2: Direct Database Edit

Connect to your MongoDB database and update the user document:

```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

### Method 3: API Request (if admin already exists)

Log in as an existing admin and make a request to:

```bash
PUT /api/users/{userId}/role
Content-Type: application/json

{
  "role": "admin"
}
```

## Access Control

### Public Routes (No login required)
- `/` - Homepage
- `/rooms` - Browse rooms
- `/about`, `/contact` - Info pages
- `/login`, `/signup` - Authentication

### User Routes (Login required, role: "user" or "admin")
- `/dashboard` - User dashboard
- `/profile` - User settings
- `/bookings` - View bookings

### Admin Routes (Login required, role: "admin" only)
- `/admin` - Admin dashboard
- `/admin/rooms` - Manage rooms (add, edit, delete)
- `/admin/bookings` - View all bookings
- `/admin/users` - Manage users
- `/admin/gallery` - Manage images
- `/admin/settings` - Manage user roles

## Authentication Flow

1. User signs up → Role defaults to "user"
2. Admin promotes user to "admin" via `/admin/settings`
3. User logs in → Session includes their role
4. Middleware checks role for protected routes
5. Admin-only API endpoints verify role before processing

## Security Features

✅ **Middleware Protection** - All admin routes redirect non-admins to home
✅ **API Authorization** - All admin operations verify admin role
✅ **Session-based** - Roles stored in JWT token
✅ **Type-safe** - Role validation at multiple levels

## Testing the System

### As a Regular User:
1. Sign up with any email
2. Try to access `/admin` → Should redirect to home
3. Try to access `/dashboard` → Should work

### As an Admin:
1. Sign up
2. Make user an admin using the setup script
3. Log in
4. Access `/admin` → Should show admin panel
5. Click "Settings" → Manage other users' roles

## Environment Variables

Make sure these are set in `.env.local`:
```
NEXTAUTH_SECRET=your-secret-key
MONGODB_URI=your-mongodb-connection-string
```
