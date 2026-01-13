# 🔐 How to Enable Authentication in Supabase

This guide will help you enable email authentication in your Supabase project for EcoChamp.

## 📋 Step-by-Step Instructions

### Step 1: Go to Authentication Settings

1. Open your Supabase Dashboard: [app.supabase.com](https://app.supabase.com)
2. Select your **EcoChamp** project
3. In the left sidebar, click on **"Authentication"**
4. Click on **"Providers"** (or go to Authentication → Providers)

### Step 2: Enable Email Provider

1. You'll see a list of authentication providers
2. Find **"Email"** in the list
3. Click the toggle switch to **enable** it (it should turn green/blue)
4. The Email provider is usually **enabled by default**, but verify it's ON

### Step 3: Configure Email Settings (Important!)

1. While in the **Email** provider settings, scroll down to find:
   - **"Enable email confirmations"** - You can keep this ON or OFF
   - **For OTP Verification:** The app uses OTP (One-Time Password) for email verification
   - OTP codes will be sent to user's email automatically

2. **OTP Settings:**
   - OTP is automatically enabled when Email provider is enabled
   - Users will receive a 6-digit code via email
   - No additional configuration needed for OTP

### Step 4: Configure Site URL (Important!)

1. Go to **Authentication** → **URL Configuration**
2. Under **"Site URL"**, add:
   ```
   exp://localhost:8081
   ```
   (This is for Expo development)

3. Under **"Redirect URLs"**, add:
   ```
   exp://localhost:8081
   ecochamp://
   ```
   (These allow redirects after authentication)

### Step 5: Verify Authentication is Working

1. Go to **Authentication** → **Users**
2. You should see an empty list (no users yet)
3. This confirms authentication is enabled and ready

### Step 6: Test in Your App

1. Make sure your `.env` file has the correct Supabase credentials:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=your-project-url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

2. Restart your Expo dev server:
   ```bash
   npm start
   ```

3. Try signing up with a test email in your app
4. Check **Authentication** → **Users** in Supabase to see if the user was created

## ✅ Verification Checklist

- [ ] Email provider is enabled (toggle is ON)
- [ ] Email confirmations are disabled (for development)
- [ ] Site URL is configured
- [ ] Redirect URLs are configured
- [ ] `.env` file has correct credentials
- [ ] App can create new users
- [ ] App can sign in existing users

## 🔧 Common Issues & Solutions

### Issue: "Email already registered" error
**Solution:** The user already exists. Try a different email or sign in instead.

### Issue: "Invalid login credentials"
**Solution:** 
- Check if email confirmations are enabled (disable for development)
- Verify the user exists in Supabase dashboard
- Check password is correct

### Issue: "Email not confirmed"
**Solution:** 
- Go to Authentication → Providers → Email
- Disable "Enable email confirmations" for development
- Or check your email inbox for confirmation link

### Issue: Users not appearing in Supabase
**Solution:**
- Check Authentication → Users in Supabase dashboard
- Verify your `.env` file has correct credentials
- Check app console for error messages

## 🎯 Quick Settings Summary

**For Development (Recommended):**
- ✅ Email provider: **Enabled**
- ❌ Email confirmations: **Disabled**
- ✅ Site URL: `exp://localhost:8081`
- ✅ Redirect URLs: `exp://localhost:8081`, `ecochamp://`

**For Production:**
- ✅ Email provider: **Enabled**
- ✅ Email confirmations: **Enabled** (for security)
- ✅ Site URL: Your production URL
- ✅ Redirect URLs: Your production URLs

## 📚 Additional Resources

- [Supabase Auth Documentation](https://supabase.com/docs/guides/auth)
- [Email Auth Setup](https://supabase.com/docs/guides/auth/auth-email)
- [React Native Auth Guide](https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native)

---

**Need Help?** Check the console logs in your app or Supabase dashboard for specific error messages.
