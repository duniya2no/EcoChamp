# ✅ Testing Your Supabase Backend Connection

Now that you've set up your tables and added API keys, let's test everything!

## 📋 Quick Checklist

- ✅ Tables created in Supabase
- ✅ API keys added to `.env` file
- ⬜ Environment variables loaded
- ⬜ Connection tested
- ⬜ Data syncing verified

## 🔧 Step 1: Verify Your .env File

Your `.env` file should look like this:

```
EXPO_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Important Notes:**
- The file should be named exactly `.env` (not `.env.txt` or `.env.local`)
- It should be in the `ecochamp` folder (same level as `package.json`)
- No spaces around the `=` sign
- No quotes around the values (unless they're part of the value itself)

## 🚀 Step 2: Restart Your Development Server

After creating/updating `.env` file, you **MUST** restart Expo:

1. **Stop the current server** (Ctrl+C in terminal)
2. **Clear cache and restart:**
   ```bash
   npx expo start --clear
   ```

This is important because Expo loads environment variables at startup!

## 🧪 Step 3: Test the Connection

### Option A: Test in the App

1. Start the app: `npx expo start`
2. Navigate to the **Track** screen
3. Add a new activity (e.g., "Bike" - 5 km)
4. Check your Supabase dashboard:
   - Go to **Table Editor**
   - Open the `activities` table
   - You should see your new activity!

### Option B: Quick Connection Test Script

Create a test file `test-connection.js` in the ecochamp folder:

```javascript
// test-connection.js
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

console.log('Testing Supabase connection...');
console.log('URL:', supabaseUrl ? '✅ Found' : '❌ Missing');
console.log('Key:', supabaseKey ? '✅ Found' : '❌ Missing');

if (supabaseUrl && supabaseKey) {
  const supabase = createClient(supabaseUrl, supabaseKey);
  
  // Test connection
  supabase.from('users').select('count').limit(1)
    .then(({ data, error }) => {
      if (error) {
        console.log('❌ Connection Error:', error.message);
      } else {
        console.log('✅ Connection successful!');
      }
    });
}
```

Run: `node test-connection.js` (if you have dotenv installed)

## 🔍 Step 4: Verify Tables Structure

Make sure your tables match the schema. In Supabase dashboard:

1. Go to **Table Editor**
2. Verify these tables exist:
   - ✅ `users`
   - ✅ `activities`
   - ✅ `challenges`
   - ✅ `challenge_participants`

3. Check columns (especially for `activities` table):
   - `id` (uuid)
   - `user_id` (uuid, references users)
   - `activity_type` (text)
   - `amount` (numeric)
   - `carbon_kg` (numeric)
   - `verified` (boolean)
   - `created_at` (timestamp)

## 🐛 Troubleshooting

### Problem: "Invalid API key" error

**Solutions:**
- Double-check the keys in `.env` file (no extra spaces)
- Make sure you're using the `anon` key (not `service_role`)
- Restart Expo dev server after changing `.env`
- Check if keys are in Supabase Dashboard → Settings → API

### Problem: "Table does not exist" error

**Solutions:**
- Verify tables exist in Supabase Table Editor
- Make sure table names match exactly (case-sensitive)
- Check if you ran the SQL schema script correctly
- Verify RLS policies are set up

### Problem: "Permission denied" error

**Solutions:**
- Check Row Level Security (RLS) policies
- Make sure RLS policies allow INSERT/SELECT operations
- For testing, you can temporarily disable RLS (not recommended for production)

### Problem: Environment variables not loading

**Solutions:**
- Make sure file is named `.env` (not `.env.txt`)
- File should be in `ecochamp` folder (root of project)
- Restart Expo with `--clear` flag
- Check that variables start with `EXPO_PUBLIC_`

## ✅ Success Indicators

You'll know it's working when:

1. ✅ No errors in console when app starts
2. ✅ Activities save to Supabase `activities` table
3. ✅ User data persists when you restart the app
4. ✅ Data appears in Supabase dashboard immediately

## 🎯 Next Steps After Testing

Once connection is working:

1. **Test Data Sync:**
   - Add activities on one device
   - Check if they appear in Supabase
   - The app should sync automatically

2. **Test User Creation:**
   - The app creates a default user on first run
   - Check `users` table in Supabase

3. **Verify RLS Policies:**
   - Make sure data is secure
   - Users should only see their own data

4. **Test Challenges:**
   - Challenges will load from database (if any exist)
   - Sample challenges will show if database is empty

## 📝 Quick Test Checklist

- [ ] `.env` file exists with correct keys
- [ ] Expo server restarted with `--clear`
- [ ] No connection errors in console
- [ ] Can add activities in app
- [ ] Activities appear in Supabase `activities` table
- [ ] User data appears in `users` table

---

**Need help?** Check the console logs for specific error messages!
