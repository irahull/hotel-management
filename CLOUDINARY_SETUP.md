# Cloudinary Integration Setup

## Step 1: Create Cloudinary Account

1. Go to [Cloudinary.com](https://cloudinary.com)
2. Sign up for a free account
3. Verify your email

## Step 2: Get Your Credentials

1. Go to the **Dashboard** 
2. You'll see your **Cloud Name** (required)
3. Go to **Settings → Upload** to create an **Upload Preset**

## Step 3: Create Upload Preset

1. In **Cloudinary Dashboard**, go to **Settings → Upload**
2. Scroll to **Upload presets** section
3. Click **Add upload preset**
4. Set:
   - **Preset name**: `hotel-management` (or any name)
   - **Signing mode**: `Unsigned`
   - Save the preset

## Step 4: Configure Environment Variables

Add these to your `.env.local`:

```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=hotel-management
```

Replace `your_cloud_name` with your actual Cloudinary Cloud Name.

## Step 5: Install Next.js Cloudinary Package

```bash
npm install next-cloudinary
```

## Step 6: Verify Installation

1. Restart your dev server: `npm run dev`
2. Go to Admin → Rooms → Add/Edit Room
3. You should see the image upload button
4. Try uploading an image

## Notes

- Room images are stored in the MongoDB database as URLs
- Up to 5 images per room
- Images are optimized by Cloudinary
- Images automatically display in booking details

## Cloudinary Dashboard URL

After setup, you can manage your uploads at:
`https://cloudinary.com/console/media_library`
