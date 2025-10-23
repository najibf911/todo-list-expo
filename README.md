# Welcome to your Expo app 👋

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

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

## To‑Do List App ✨

This project now includes a simple To‑Do List app with:

- Components: reusable `TodoItem` and `TodoForm`
- Navigation: a new `Todos` tab + detail/edit screens
- State management: [Zustand]
- External API: configurable base URL (MockAPI.io example)

### Struktur file utama

- `app/(tabs)/todos.tsx` — layar daftar to‑do
- `app/todos/new.tsx` — form tambah to‑do
- `app/todos/[id].tsx` — form edit / detail to‑do
- `stores/todoStore.ts` — state & actions (fetch/add/update/delete)
- `services/todoApi.ts` — panggilan HTTP ke API eksternal
- `lib/api.ts` — instance Axios dengan base URL dari konfigurasi

### Setup API eksternal (MockAPI.io)

1) Buat API gratis di https://mockapi.io

- Create New Project → beri nama bebas
- Add Resource → nama resource `todos`
- Tambahkan kolom berikut (type):
   - `title` (string)
   - `completed` (boolean)
   - `notes` (string, optional)
   - `createdAt` (string, optional)
- Catat Base URL proyek, contoh: `https://your-subdomain.mockapi.io/api/v1`

2) Masukkan Base URL ke konfigurasi Expo

- Buka `app.json`, ubah bagian `extra.apiBaseUrl`:

   ```json
   {
      "expo": {
         "extra": {
            "apiBaseUrl": "https://your-subdomain.mockapi.io/api/v1"
         }
      }
   }
   ```

   Alternatif: gunakan environment variable `EXPO_PUBLIC_API_BASE_URL` saat menjalankan aplikasi.

3) Jalankan aplikasi

```powershell
npm install
npx expo start
```

Di tab `Todos`, Anda bisa:

- Menarik untuk refresh data dari API
- Menambah to‑do (POST), mengubah (PUT), menandai selesai, dan hapus (DELETE)
