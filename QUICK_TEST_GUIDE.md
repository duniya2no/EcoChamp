# ✅ Quick Test Guide - Your Next Steps

You've done the hard part! Now let's test if everything works.

## 🚀 Step 1: Restart Your App (IMPORTANT!)

Environment variables load when the app starts, so you **MUST** restart:

```bash
# Stop the current server (press Ctrl+C)
# Then restart:
npx expo start --clear
```

The `--clear` flag clears the cache to make sure new environment variables are loaded.

## ✅ Step 2: Test the Connection

1. **Open your app** (simulator or device)

2. **Go to Track screen**

3. **Add a test activity:**
   - Tap "Bike" quick add button
   - Or add "Car" - 10 km

4. **Check Supabase Dashboard:**
   - Go to https://app.supabase.com
   - Click your project
   - Go to **Table Editor**
   - Click on **`activities`** table
   - You should see your activity! 🎉

## 🔍 Step 3: Verify It's Working

Look for these signs:

✅ **Working correctly:**
- No errors in the console/terminal
- Activities appear in Supabase `activities` table
- User data appears in `users` table
- App functions normally

❌ **Not working:**
- Error messages about "Invalid API key"
- Error messages about "Table does not exist"
- Activities don't appear in Supabase
- App crashes or shows errors

## 🐛 Common Issues

### "Invalid API key" Error

**Fix:**
1. Check your `.env` file format:
   ```
   EXPO_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
   ```
   - No spaces around `=`
   - No quotes around values
   - Make sure it's the `anon` key (not `service_role`)

2. Restart Expo with `--clear` flag

### "Table does not exist" Error

**Fix:**
1. Go to Supabase Dashboard → Table Editor
2. Verify tables exist: `users`, `activities`, `challenges`, `challenge_participants`
3. If missing, re-run `DATABASE_SCHEMA.sql` in SQL Editor

### Environment Variables Not Loading

**Fix:**
1. File must be named exactly `.env` (with the dot)
2. File must be in `ecochamp` folder (same level as `package.json`)
3. Restart Expo server
4. Check variables start with `EXPO_PUBLIC_`

## ✅ Success Checklist

- [ ] `.env` file exists with correct keys
- [ ] Expo server restarted with `--clear`
- [ ] No errors when app starts
- [ ] Can add activities in the app
- [ ] Activities appear in Supabase `activities` table
- [ ] User appears in `users` table

## 🎯 What Happens Next

Once it's working:

1. **All activities save to Supabase** automatically
2. **Data persists** even if you close the app
3. **Multi-device sync** (if you use same account)
4. **Ready for production** deployment

---

**Need more help?** Check `TESTING_BACKEND.md` for detailed troubleshooting!
