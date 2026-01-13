# 🚀 Complete Supabase Setup Guide for EcoChamp

This is a **beginner-friendly, step-by-step guide** to set up Supabase backend for your EcoChamp app. Follow each step carefully.
---
## 📋 Table of Contents

1. [What is Supabase?](#what-is-supabase)
2. [Step 1: Create Supabase Account](#step-1-create-supabase-account)
3. [Step 2: Create a New Project](#step-2-create-a-new-project)
4. [Step 3: Get Your API Keys](#step-3-get-your-api-keys)
5. [Step 4: Set Up Database Schema](#step-4-set-up-database-schema)
6. [Step 5: Configure Your App](#step-5-configure-your-app)
7. [Step 6: Test the Connection](#step-6-test-the-connection)
8. [Step 7: Enable Authentication (Optional)](#step-7-enable-authentication-optional)
9. [Troubleshooting](#troubleshooting) 

---

## 🤔 What is Supabase?

Supabase is like "Firebase but with PostgreSQL database". It provides:
- ✅ **Database** (PostgreSQL - like MySQL but more powerful)
- ✅ **Authentication** (user sign-up, login)
- ✅ **Storage** (files, images)
- ✅ **Real-time** (live updates)
- ✅ **Free tier** (generous for small apps)


**For EcoChamp:** We use it to store user data, activities, and challenges in the cloud. 
---

## Step 1: Create Supabase Account

### 1.1 Go to Supabase Website

1. Open your web browser
2. Go to: **https://supabase.com**
3. Click the **"Start your project"** or **"Sign Up"** button (top right)

### 1.2 Sign Up

You can sign up with:
- ✅ GitHub account (recommended - easiest)
- ✅ Email address
- ✅ Google account

**Choose one:**
- **Option A (GitHub):** Click "Continue with GitHub" → Authorize Supabase
- **Option B (Email):** Enter email → Check inbox → Click verification link
- **Option C (Google):** Click "Continue with Google" → Select account

### 1.3 Verify Email (if using email)

- Check your email inbox
- Click the verification link from Supabase
- You'll be redirected to the dashboard

**✅ You should now see the Supabase Dashboard!**

---

## Step 2: Create a New Project

### 2.1 Start New Project

1. In the Supabase dashboard, click the **"New Project"** button (green button)
2. You'll see a form to fill out

### 2.2 Fill in Project Details

**Project Name:**
```
ecochamp
```
(or any name you like)

**Database Password:**
- ⚠️ **IMPORTANT:** Create a STRONG password
- Write it down somewhere safe (you'll need it later)
- Must be at least 8 characters
- Example: `MyEcoChamp2024!Secure`

**Region:**
- Choose the region closest to you or your users
- Examples:
  - **US East (Ohio)** - if in USA
  - **Europe (Ireland)** - if in Europe
  - **Asia Pacific (Singapore)** - if in Asia

**Pricing Plan:**
- Select **"Free"** (perfect for development and small apps)
- Free tier includes:
  - 500 MB database
  - 1 GB file storage
  - 50,000 monthly active users
  - More than enough for starting!

### 2.3 Create Project

1. Click the **"Create new project"** button
2. ⏳ **Wait 1-2 minutes** while Supabase sets up your database
3. You'll see a loading screen: "Setting up your project..."

**✅ When done, you'll see: "Project is ready!"**

---

## Step 3: Get Your API Keys

These keys connect your app to Supabase.

### 3.1 Go to Project Settings

1. In your project dashboard, click the **⚙️ Settings** icon (bottom left sidebar)
2. Click **"API"** in the settings menu

### 3.2 Copy Your Keys

You'll see several sections. Find these two values:

**1. Project URL:**
- Look for **"Project URL"** or **"Reference ID"**
- Example: `https://abcdefghijklmnop.supabase.co`
- Click the **copy icon** 📋 next to it
- **Save it somewhere** (we'll use it soon)

**2. Anon Public Key:**
- Look for **"Project API keys"** section
- Find the key labeled **"anon"** or **"public"**
- It's a very long string starting with `eyJhbGci...`
- Click the **copy icon** 📋 next to it
- **Save it somewhere** (we'll use it soon)

**⚠️ IMPORTANT:**
- The **anon** key is safe to use in your app (it's protected by security rules)
- **NEVER** share the **service_role** key (it's like a master key)
- Keep these keys private

**✅ You now have:**
- ✅ Project URL
- ✅ Anon Public Key

---

## Step 4: Set Up Database Schema

This creates the tables (like Excel sheets) to store your app data.

### 4.1 Open SQL Editor

1. In the Supabase dashboard, click **"SQL Editor"** in the left sidebar
2. Click the **"+ New query"** button (top right)

### 4.2 Copy the Schema

1. Open the file `DATABASE_SCHEMA.sql` in your EcoChamp project
2. Select **ALL** the text (Ctrl+A or Cmd+A)
3. Copy it (Ctrl+C or Cmd+C)

### 4.3 Paste and Run

1. Go back to Supabase SQL Editor
2. Paste the SQL code (Ctrl+V or Cmd+V)
3. Click the **"Run"** button (or press Ctrl+Enter / Cmd+Enter)

### 4.4 Check for Success

You should see:
- ✅ Green message: **"Success. No rows returned"**
- Or: **"Success. Rows returned: X"**

**If you see an error:**
- Make sure you copied the ENTIRE file
- Check for any syntax errors (red text)
- Try running it again

### 4.5 Verify Tables Were Created

1. Click **"Table Editor"** in the left sidebar
2. You should see **4 tables**:
      - ✅ `users`
      - ✅ `activities`
      - ✅ `challenges`
      - ✅ `challenge_participants`

**✅ Database schema is ready!**

---

## Step 5: Configure Your App

Now connect your app to Supabase.

### 5.1 Create Environment File

1. Go to your `ecochamp` folder in your code editor
2. Create a new file named: **`.env`**
   - ⚠️ Make sure it starts with a **dot** (.)
   - Not `env.txt` or `env` - it must be `.env`

### 5.2 Add Your Keys

Open the `.env` file and paste this (replace with YOUR keys):

```env
EXPO_PUBLIC_SUPABASE_URL=your-project-url-here
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Example (with real-looking values):**
```env
EXPO_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY0NzY5MjEyMCwiZXhwIjoxOTYzMjY4MTIwfQ.abcdefghijklmnopqrstuvwxyz123456789
```

**⚠️ Replace:**
- `your-project-url-here` → Your actual Project URL from Step 3.2
- `your-anon-key-here` → Your actual Anon Key from Step 3.2

### 5.3 Save the File

- Save the `.env` file (Ctrl+S or Cmd+S)
- Make sure it's saved in the `ecochamp` folder (same level as `package.json`)

**✅ Your app is now configured!**

---

## Step 6: Test the Connection

Let's make sure everything works!

### 6.1 Restart Your Development Server

1. If your app is running, **stop it** (Ctrl+C in terminal)
2. Start it again:
   ```bash
   npm start
   ```
   or
   ```bash
   npx expo start
   ```

### 6.2 Check Console for Errors

1. Open your app (simulator/device)
2. Look at the terminal/console
3. You should see:
   - ✅ No errors about "Supabase" or "API key"
   - ✅ App loads normally

### 6.3 Test Data Storage

1. Open the app
2. Go to the **Track** tab
3. Add an activity (e.g., "Bike" - 5 km)
4. Go back to Supabase dashboard
5. Click **"Table Editor"** → **"activities"** table
6. You should see your activity there! 🎉

**✅ If you see your data in Supabase, it's working!**

---

## Step 7: Enable Authentication (Optional)

Right now, the app works with a default user. To add real user accounts:

### 7.1 Go to Authentication Settings

1. In Supabase dashboard, click **"Authentication"** in left sidebar
2. Click **"Providers"** tab

### 7.2 Enable Email Provider

1. Find **"Email"** provider
2. It should be **already enabled** by default
3. For development, you can disable email confirmation:
   - Toggle **"Confirm email"** to OFF (for testing)
   - Turn it ON for production

### 7.3 Configure Email Templates (Optional)

1. Click **"Email Templates"** tab
2. Customize welcome emails, password reset, etc.
3. Or leave defaults for now

**✅ Authentication is ready!**

---

## 🎉 Congratulations!

Your Supabase backend is now fully set up! Your app can now:
- ✅ Store activities in the cloud
- ✅ Sync data across devices
- ✅ Keep user progress saved
- ✅ Share challenges with other users

---

## 🔍 Troubleshooting

### Problem: "Invalid API key" error

**Solution:**
1. Check your `.env` file exists
2. Verify keys are correct (no extra spaces)
3. Restart Expo dev server
4. Make sure keys are from the correct project

### Problem: "Table does not exist"

**Solution:**
1. Go to SQL Editor in Supabase
2. Run the `DATABASE_SCHEMA.sql` again
3. Check Table Editor to see if tables exist

### Problem: Data not saving

**Solution:**
1. Check internet connection
2. Verify `.env` file has correct keys
3. Check browser/app console for errors
4. Make sure you ran the database schema

### Problem: Can't find API keys

**Solution:**
1. Go to: Settings → API
2. Look for "Project URL" and "anon public" key
3. They're in different sections - scroll down if needed
4. Use the copy button, don't type manually

### Problem: "Project URL not found"

**Solution:**
1. Make sure you created a project (Step 2)
2. Check you're in the correct project
3. Project URL format: `https://xxxxx.supabase.co`

### Problem: App works but data doesn't sync

**Solution:**
1. This is normal! The app works offline first
2. Data syncs in the background
3. Check Supabase Table Editor after a few seconds
4. Refresh your app to see synced data

---

## 📚 Additional Resources

- **Supabase Docs:** https://supabase.com/docs
- **Supabase Dashboard:** https://app.supabase.com
- **React Native Guide:** https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native

---

## 🆘 Need Help?

1. Check the error message in your console
2. Read the error carefully
3. Check this guide again
4. Visit Supabase documentation
5. Check Supabase Discord community

---

## ✅ Quick Checklist

Before you start:
- [ ] Supabase account created
- [ ] Project created
- [ ] API keys copied
- [ ] Database schema run
- [ ] `.env` file created with keys
- [ ] App restarted
- [ ] Test data saved successfully

**If all checked, you're ready to go! 🚀**

---

**Last Updated:** 2024
**Version:** 1.0
