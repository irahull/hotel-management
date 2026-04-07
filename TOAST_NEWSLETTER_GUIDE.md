# Toast Notifications & Newsletter Integration Guide

## 🎉 What's New

### 1. **Toast Notifications System**
- **Library**: Sonner (lightweight, modern, accessible)
- **Status**: ✅ Integrated across the entire app
- **Location**: Top-right corner of the screen
- **Features**:
  - Success messages (green)
  - Error messages (red)
  - Info messages (blue)
  - Close button on each toast
  - Auto-dismiss after 4 seconds

### 2. **Newsletter Feature**
- **Database Model**: MongoDB Newsletter collection
- **Storage**: Email addresses, subscription date, unsubscribe status
- **Fields**:
  - `email` - User email (unique, lowercase)
  - `subscribedAt` - Subscription timestamp
  - `unsubscribed` - Boolean flag
  - `unsubscribedAt` - Unsubscribe timestamp

#### API Endpoint: `/api/newsletter`

**POST Request:**
```javascript
POST /api/newsletter
{
  "email": "user@example.com"
}
```

**Response:**
```javascript
// Success (201)
{ "message": "Successfully subscribed to newsletter!" }

// Already subscribed (409)
{ "error": "Email is already subscribed" }

// Already unsubscribed (200) - Will resubscribe
{ "message": "Successfully resubscribed!" }

// Invalid email (400)
{ "error": "Invalid email format" }
```

**GET Request:**
```javascript
GET /api/newsletter
// Returns: { "subscribers": <count> }
```

### 3. **Improved Navigation / Navbar**
- **Login Button**: Now larger and more prominent
- **Sign Up Button**: Added dedicated sign-up button (white with blue border)
- **Layout**: Responsive buttons that scale on mobile devices
- **Changes**:
  - Desktop: Both buttons visible with proper spacing
  - Mobile: Buttons adapt size but remain visible
  - When logged in: User profile icon appears

### 4. **Toast Implementation Throughout the App**

#### RoomDetailsBooking Component
```javascript
// Success toast
toast.success("🛎️ Room added to cart!", {
  description: "Proceed to checkout to complete your booking"
});

// Error toast
toast.error("Booking Error", {
  description: err.message || "Failed to add room to cart"
});
```

#### Checkout Page
```javascript
// Error handling
toast.error("Booking Error", {
  description: error.message || "Failed to create booking"
});
```

#### Newsletter Form
```javascript
// Success
toast.success("✨ Successfully subscribed! Check your email for updates.");

// Already subscribed
toast.info("You're already subscribed to our newsletter! 📬");

// Error
toast.error(data.error || "Failed to subscribe");
```

## 📁 Files Created/Modified

### New Files:
1. **`lib/models/Newsletter.ts`** - Newsletter MongoDB model
2. **`app/api/newsletter/route.ts`** - Newsletter API endpoint
3. **`components/NewsletterForm.tsx`** - Reusable newsletter form component

### Modified Files:
1. **`app/providers.tsx`** - Added Toaster from sonner
2. **`app/(public)/page.tsx`** - Integrated NewsletterForm component
3. **`components/Navigation.tsx`** - Improved login/signup buttons
4. **`components/RoomDetailsBooking.tsx`** - Replaced alerts with toast
5. **`app/(public)/booking/checkout/page.tsx`** - Replaced alerts with toast
6. **`lib/models/index.ts`** - Exported Newsletter model

## 🚀 How to Use

### Newsletter Subscription

**HomePage Newsletter Section:**
```jsx
<NewsletterForm />
```

The form automatically:
- Validates email format
- Checks for duplicates
- Shows success/error toasts
- Clears input on success
- Prevents duplicate submissions

### Displaying Toast Notifications

**In any client component:**
```javascript
import { toast } from "sonner";

// Success toast
toast.success("Success message!");

// Error toast
toast.error("Error message");

// Info toast
toast.info("Information");

// With description
toast.success("Title", {
  description: "Detailed message"
});
```

### Newsletter Admin Features

**Check subscriber count:**
```bash
curl http://localhost:3000/api/newsletter
```

**Manual email query (MongoDB):**
```javascript
db.newsletters.find({ unsubscribed: false })
```

## 📊 Database Schema

### Newsletter Collection
```javascript
{
  _id: ObjectId,
  email: "user@example.com",
  subscribedAt: 2024-03-25T10:00:00.000Z,
  unsubscribed: false,
  unsubscribedAt: null,
  createdAt: 2024-03-25T10:00:00.000Z,
  updatedAt: 2024-03-25T10:00:00.000Z
}
```

## ⚠️ Important Notes

1. **Sonner Installation**: Don't forget to run `npm install sonner`
2. **Email Validation**: Both client and server-side validation is implemented
3. **Toast Position**: Configured to top-right; can be changed in `providers.tsx`
4. **Unique Emails**: MongoDB enforces unique email constraint in Newsletter collection
5. **Case Insensitive**: All emails are stored in lowercase for consistency

## 🎨 Toast Customization

Edit the Toaster props in `app/providers.tsx`:
```jsx
<Toaster 
  position="top-right"        // top-left, top-center, top-right, bottom-left, bottom-center, bottom-right
  theme="light"              // light, dark, system
  richColors                 // Enable colored backgrounds
  closeButton               // Show close button
  expand={true}            // Expand toasts on arrival
/>
```

## 🧪 Testing Checklist

- [ ] Newsletter form accepts valid email
- [ ] Newsletter shows success toast
- [ ] Duplicate email prevention works
- [ ] Adding room to cart shows toast
- [ ] Checkout errors display toast
- [ ] Login/signup buttons are visible and clickable
- [ ] Toast appears at top-right corner
- [ ] Toasts auto-dismiss after 4 seconds
- [ ] Email is saved to MongoDB Newsletter collection

## 📞 Troubleshooting

**Toasts not appearing:**
- Ensure `sonner` is installed: `npm install sonner`
- Check that `Toaster` is added to `app/providers.tsx`
- Verify AuthProvider wraps children in layout

**Newsletter API returning 500:**
- Check MongoDB connection in `.env.local`
- Verify email format is valid
- Check browser console for detailed error

**Duplicate email errors:**
- The system intentionally prevents duplicate subscriptions
- User can resubscribe if they were previously unsubscribed

