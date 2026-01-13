# 🔧 Backend Setup Guide

This guide will help you set up Supabase backend for EcoChamp.

## 📋 Prerequisites

1. A Supabase account (free tier works fine)
   - Sign up at [supabase.com](https://supabase.com)

## 🚀 Setup Steps

### 1. Create Supabase Project

1. Go to [app.supabase.com](https://app.supabase.com)
2. Click "New Project"
3. Fill in:
   - Project name: `ecochamp`
   - Database password: (choose a strong password)
   - Region: (choose closest to your users)
4. Wait for project to be created (~2 minutes)

### 2. Get API Keys

1. In your Supabase project dashboard
2. Go to **Settings** → **API**
3. Copy:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon public** key (under "Project API keys")

### 3. Create Environment Variables

1. In the `ecochamp` folder, create a `.env` file:
   ```bash
   EXPO_PUBLIC_SUPABASE_URL=your-project-url-here
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

2. Replace the placeholder values with your actual keys

**⚠️ Important:** Never commit the `.env` file to Git. It's already in `.gitignore`.

### 4. Run Database Schema

1. In Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy and paste the entire contents of `DATABASE_SCHEMA.sql`
4. Click "Run" (or press Ctrl+Enter)
5. You should see "Success. No rows returned"

### 5. Verify Tables

1. Go to **Table Editor** in Supabase dashboard
2. You should see 4 tables:
   - `users`
   - `activities`
   - `challenges`
   - `challenge_participants`

### 6. Enable Authentication (Required for Login/Signup)

1. Go to **Authentication** → **Providers** in Supabase dashboard
2. Find **"Email"** provider and make sure it's **enabled** (toggle should be ON)
3. Click on **"Email"** to configure it:
   - **Disable "Enable email confirmations"** for development (makes testing easier)
   - For production, you can enable email confirmations later
4. Go to **Authentication** → **URL Configuration**:
   - **Site URL**: `exp://localhost:8081` (for Expo development)
   - **Redirect URLs**: Add `exp://localhost:8081` and `ecochamp://`
5. Save all changes

**📝 Note:** Email provider is usually enabled by default, but verify it's ON.

### 7. Test the Connection

1. In your app, start the Expo dev server:
   ```bash
   npm start
   ```

2. The app will automatically use the backend if environment variables are set
3. Check the console for any connection errors

## ✅ Verification

Once set up, your app will:
- ✅ Store all activities in Supabase
- ✅ Sync user data (points, levels, badges)
- ✅ Save challenges and participants
- ✅ Work offline with local storage, sync when online

## 🔒 Security Notes

- The `anon` key is safe to use in client-side code (it's protected by Row Level Security)
- RLS policies ensure users can only access their own data
- All tables have proper security policies enabled

## 🐛 Troubleshooting

### "Invalid API key" error
- Check that `.env` file exists and has correct values
- Restart Expo dev server after creating `.env`
- Verify keys in Supabase dashboard

### "Table does not exist" error
- Make sure you ran the `DATABASE_SCHEMA.sql` script
- Check Table Editor to see if tables exist

### Data not syncing
- Check browser/app console for errors
- Verify RLS policies are enabled
- Make sure user is authenticated (if using auth)

## 📚 Additional Resources

- [Supabase Docs](https://supabase.com/docs)
- [Supabase React Native Guide](https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

---

**Need Help?** Check the main README.md or Supabase documentation.
