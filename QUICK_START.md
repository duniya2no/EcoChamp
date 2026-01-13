# 🚀 Quick Start Guide

Get EcoChamp running in 5 minutes!

## 📱 Running the App (Offline Mode)

The app works **perfectly without backend** - all data is stored locally.

1. **Install dependencies**
   ```bash
   cd ecochamp
   npm install
   ```

2. **Start the app**
   ```bash
   npx expo start
   ```

3. **Run on your device**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

**That's it!** The app is fully functional with local storage.

## ☁️ Enable Backend (Optional)

To sync data across devices and enable cloud storage:

1. **Set up Supabase** (5 minutes)
   - Follow `BACKEND_SETUP.md` for detailed instructions
   - Create a free Supabase account
   - Run the database schema
   - Add your keys to `.env` file

2. **Restart the app**
   - The app will automatically use backend if configured
   - Data syncs in the background

## ✅ What Works Out of the Box

- ✅ Carbon tracking (all activity types)
- ✅ Gamification (levels, badges, points, streaks)
- ✅ Challenges system
- ✅ Visualizations
- ✅ User profile
- ✅ All features fully functional

## 🔧 Troubleshooting

**App won't start?**
- Make sure you're in the `ecochamp` folder
- Run `npm install` again
- Clear Expo cache: `npx expo start --clear`

**Backend not working?**
- Check `BACKEND_SETUP.md`
- Verify `.env` file exists and has correct keys
- Restart Expo dev server

---

**Need help?** Check `README.md` or `BACKEND_SETUP.md` for more details.
