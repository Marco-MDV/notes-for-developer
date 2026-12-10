# React Native practical guide

[Guida completa in italiano, con immagini e documento Word](React-Native-IT/README.md)

Build a reading list, open a book in a second screen, then save notes across app restarts. These examples target Android and iOS. If you already use React on the web, components, props and hooks carry over. The renderer creates native views and Metro serves your JavaScript during development.

## Run the examples

Install Node.js LTS. Create a blank JavaScript project so that each example can replace `App.js` directly.

```sh
npx create-expo-app@latest ReadingLab --template blank
cd ReadingLab
npx expo install react-native-safe-area-context
```

Choose one file below, copy its contents into the generated `App.js`, install its additional dependencies, then run `npx expo start`. Open the project with a compatible Expo Go client or development build. Keep the generated package versions together. Use `npx expo install --check` to check compatibility.

| Example | Extra installation | Try it |
| --- | --- | --- |
| [Searchable reading list](examples/react-native/ReadingList.js) | Already covered above | Mark a book finished, filter it out and clear the search. Its status stays checked. Search for an unknown title to see the empty state. |
| [Library and book detail](examples/react-native/BookStack.js) | `npm install @react-navigation/native @react-navigation/native-stack`, then `npx expo install react-native-screens` | Open book 42, check the ID in the detail screen and use the header back button. |
| [Persistent local notes](examples/react-native/LocalNotes.js) | `npx expo install expo-sqlite` | Save a title containing an apostrophe. Close and reopen the same installed app. The note should still appear. A blank title disables Save. |

The default Expo Router template uses files in the route directory and manages its own navigation container. The blank template above makes the component entry point explicit. Find dependencies in `package.json`, bundled images in `assets` and native settings in the app config. [Expo project setup](https://docs.expo.dev/get-started/create-a-project/)

## Build a screen

| UI task | Native component or API | Detail |
| --- | --- | --- |
| Arrange a row | View and StyleSheet | The default flex direction is column. Set row to place siblings side by side. justifyContent follows the main axis. |
| Show a label | Text | Nest a Text inside another Text to style part of a sentence. |
| Collect input | TextInput | Bind value and onChangeText to state. onChangeText passes the new string directly. |
| Handle a tap | Button or Pressable | Use Button for a standard action. Pressable supports pressed styles and custom content. Give icon-only actions an accessible name. |
| Display an image | Image | Use a static require for a bundled image, or source={{ uri }} and explicit dimensions for a remote image. |
| Present an overlay | Modal | Control visible with state. Supply onRequestClose so Android Back can dismiss it. |
| Avoid system bars | SafeAreaProvider and SafeAreaView | Import both from react-native-safe-area-context. Apply insets once per edge. |

A small form fits in a ScrollView. A long catalog belongs in a FlatList, which renders a window of rows. Destructure `{ item }` inside renderItem. Store selection by ID outside each row so that filtering and row recycling preserve the selection. For a responsive form, read useWindowDimensions inside the component and test large text, rotation and the on-screen keyboard. [FlatList](https://reactnative.dev/docs/flatlist) · [Safe areas](https://reactnative.dev/docs/safeareaview)

## Navigate and share state

Register a list and a detail screen in a native stack. From the list, call `navigation.navigate('Book', { id: '42' })`. Read `route.params.id` in the detail screen. Pass the ID so the destination can load the current record. Put a stack inside a tab when each section needs its own back history. A drawer suits top-level destinations that can sit behind a menu. [React Navigation native stack](https://reactnavigation.org/docs/native-stack-navigator/)

Keep a draft or search query in local state. Share a theme or signed-in user through Context. Redux Toolkit helps when several features update the same records. For data that should survive a restart, choose storage explicitly. The local notes example creates its table in SQLiteProvider.onInit, binds the title to a SQL placeholder and uses the inserted row ID as its list key. Synchronizing offline edits to a server requires application logic. [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)

## Load remote data and restore a session

A mobile client can use the same HTTPS API as a web client. On a physical phone, localhost points to the phone. For a development backend use an address reachable from the device. Check HTTP status before accepting a response:

```js
async function getBook(apiBase, id, signal) {
  const response = await fetch(
    `${apiBase}/books/${encodeURIComponent(id)}`,
    { signal }
  );
  if (!response.ok) throw new Error(`Book request failed (${response.status})`);
  return response.json();
}
```

Give the screen loading, empty, success and retry states. If a request belongs to a screen effect, abort it in cleanup and ignore cancellation. On startup, restore the session before choosing the signed-in stack. Sensitive tokens on Android and iOS can use SecureStore. The backend still checks expiry and permissions on each protected request. Clear local credentials on logout and revoke the session when the backend supports it. [Expo SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/)

## Use device features and ship a build

- **Camera and location.** Ask for access when the user chooses the feature. After launching the image picker check `result.canceled` before reading `result.assets[0].uri`. If a photo must survive cache cleanup, copy it into persistent app storage before saving its URI. For a location-based note, allow manual entry if permission is denied. [Expo ImagePicker](https://docs.expo.dev/versions/latest/sdk/imagepicker/)
- **Local and remote notifications.** Schedule reminders locally. For remote delivery with Expo Push Service, configure the plugin, build a compatible client, create an Android channel, request permission and obtain an Expo push token with the project ID. Send it to your backend. Handle receipt and notification taps separately and clean up listeners. [Push setup](https://docs.expo.dev/push-notifications/push-notifications-setup/)
- **Development builds.** Expo Go includes a fixed set of native modules. Build your own development client when you add native code or change native configuration. Fast Refresh handles many JavaScript edits. [Development builds](https://docs.expo.dev/develop/development-builds/introduction/)
- **Release.** Check application identifiers, version and build numbers. With EAS CLI configured, run `eas build:configure`, then build for Android, iOS or both with `eas build --platform all`. Install and test the signed build before submitting to the stores. [EAS Build](https://docs.expo.dev/build/setup/)
