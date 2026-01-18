# React Expo Frontend Guide

### Environment set up ###
- Create a .env file in the frontend directory, and copy the variable from .env.example into it
- Log in / create an account for Clerk (https://dashboard.clerk.com/sign-in?redirect_url=https%3A%2F%2Fdashboard.clerk.com%2F)

- Create and name your application. 
- In the overview section, scroll down to find 'Set your Clerk API keys'
![App screenshot]assets/images/clerk-auth-key.jpeg

- Copy the value 'EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY='
- Create a new .env file in the frontend dir, and paste in value.



(Expo info below)

### Welcome to your Expo app 👋 ###

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
    npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).


