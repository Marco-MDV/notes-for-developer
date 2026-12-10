# React Native · Guida pratica in italiano

[Scarica la guida in Word](Guida-React-Native.docx) · [Avvia gli esempi con Expo](../React-Native.md#run-the-examples)

## Indice

1. [Che cos’è React Native](#scheda-1)
2. [Come funziona il rendering](#scheda-2)
3. [Scegliere tra Expo e un progetto nativo](#scheda-3)
4. [Creare e avviare il progetto](#scheda-4)
5. [Orientarsi nei file del progetto](#scheda-5)
6. [Componenti e stili](#scheda-6)
7. [Disporre gli elementi con Flexbox](#scheda-7)
8. [Da HTML ai componenti nativi](#scheda-8)
9. [Liste con ScrollView e FlatList](#scheda-9)
10. [Verifica pratica sulle liste](#scheda-10)
11. [Estrarre componenti riutilizzabili](#scheda-11)
12. [Finestre modali e animazioni](#scheda-12)
13. [Mostrare un’immagine](#scheda-13)
14. [Configurare la barra di stato](#scheda-14)
15. [Organizzare schermate e componenti](#scheda-15)
16. [Scegliere tra Button e Pressable](#scheda-16)
17. [Rispettare le aree sicure](#scheda-17)
18. [Decidere quando cambiare schermata](#scheda-18)
19. [Annidare e formattare il testo](#scheda-19)
20. [Adattare il layout e gestire la tastiera](#scheda-20)
21. [Navigare con uno stack](#scheda-21)
22. [Scegliere tra stato locale, Context e Redux](#scheda-22)
23. [Navigazione annidata e programmatica](#scheda-23)
24. [Gestire un campo di testo](#scheda-24)
25. [Caricare dati con HTTP](#scheda-25)
26. [Autenticazione e ripristino della sessione](#scheda-26)
27. [Fotocamera, posizione, mappe e SQLite](#scheda-27)
28. [Sviluppare con i progetti nativi](#scheda-28)
29. [Preparare e pubblicare una build](#scheda-29)
30. [Notifiche locali e push](#scheda-30)

<a id="scheda-1"></a>

## 1. Che cos’è React Native

Con React Native puoi costruire un’app Android e iOS usando componenti, props e hook di React. Per esempio, una riga di un catalogo può ricevere il titolo di un libro e una funzione da chiamare quando il lettore lo seleziona.

Sul telefono, View dispone gli elementi, Text mostra il titolo e Pressable gestisce il tocco. Il componente che possiede i dati decide che cosa succede dopo la selezione. Questa divisione permette di riutilizzare la riga in schermate diverse.

[Apri i tre esempi del repository](https://github.com/Marco-MDV/notes-for-developer/tree/main/Front-End/examples/react-native)

![Che cos’è React Native — figura 1](media/image24.png)


<a id="scheda-2"></a>

## 2. Come funziona il rendering

Quando cambia lo stato, React calcola quali elementi dell’interfaccia aggiornare. Il renderer di React Native applica le modifiche alle viste della piattaforma. Se cambi il titolo di una riga, puoi aggiornare il testo mantenendo la posizione della lista.

![Come funziona il rendering — figura 2](media/image21.png)

Durante lo sviluppo, Metro risolve gli import e prepara il bundle JavaScript. Fast Refresh mostra molte modifiche mentre lavori. Quando aggiungi una dipendenza che contiene codice nativo, il client installato sul telefono deve includere quel codice.

![Come funziona il rendering — figura 3](media/image14.png)


<a id="scheda-3"></a>

## 3. Scegliere tra Expo e un progetto nativo

Expo è un framework per React Native. Expo Go è un’app già compilata con un insieme prestabilito di moduli: è comoda per provare un esercizio che usa quei moduli. Una development build è una versione di sviluppo della tua app e può includere dipendenze native aggiuntive.

Puoi anche gestire direttamente i progetti Android e iOS. Questa scelta riguarda soprattutto chi mantiene configurazione, compilazione e integrazioni native. In entrambi i percorsi scrivi componenti React Native.

[Quando usare una development build](https://docs.expo.dev/develop/development-builds/introduction/)

![Scegliere tra Expo e un progetto nativo — figura 4](media/image22.png)


<a id="scheda-4"></a>

## 4. Creare e avviare il progetto

Installa Node.js LTS. Per seguire gli esempi di questa guida scegli il template blank: il suo punto di ingresso applicativo è App.js. Esegui questi comandi in una cartella di lavoro.

```sh
npx create-expo-app@latest NoteMobile --template blank
cd NoteMobile
npx expo start
```

Apri il progetto in un client compatibile con l’SDK installato. Se usi un telefono sulla rete locale, il dispositivo deve poter raggiungere il computer che esegue Metro. Cambia il testo iniziale e salva il file per verificare il collegamento.

[Creare un progetto Expo](https://docs.expo.dev/get-started/create-a-project/)

![Creare e avviare il progetto — figura 5](media/image17.png)


<a id="scheda-5"></a>

## 5. Orientarsi nei file del progetto

Parti da App.js per modificare la schermata iniziale del template blank. In package.json trovi gli script e le versioni delle dipendenze; in app.json trovi il nome dell’app, le icone e la configurazione dei plugin. La cartella assets raccoglie immagini e altre risorse incluse nel pacchetto.

Un progetto con Expo Router organizza le schermate nella directory app o src/app. Il file _layout.tsx descrive il layout condiviso e il navigatore. Prima di copiare un esempio, verifica quale punto di ingresso usa il tuo progetto.


<a id="scheda-6"></a>

## 6. Componenti e stili

La prop style accetta un oggetto JavaScript oppure un array di stili. Puoi usare un oggetto inline per un valore dinamico e StyleSheet.create per le regole condivise. Negli array, se due regole impostano la stessa proprietà, prevale l’ultima.

```jsx
import { StyleSheet, Text, View } from 'react-native';

export default function BookCard({ title }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, backgroundColor: '#f1f5f9' },
  title: { fontSize: 18, fontWeight: '600' },
});
```

Le proprietà composte si scrivono in camelCase, come backgroundColor. Un valore numerico per il padding esprime un’unità di layout indipendente dalla densità dello schermo.

![Componenti e stili — figura 6](media/image24.png)


<a id="scheda-7"></a>

## 7. Disporre gli elementi con Flexbox

In una View, flexDirection vale column per impostazione predefinita. Con due pulsanti, quindi, il secondo appare sotto il primo. Imposta flexDirection su row per affiancarli.

justifyContent distribuisce lo spazio lungo l’asse principale; alignItems allinea gli elementi sull’asse trasversale. In una riga, justifyContent: 'space-between' allontana due pulsanti verso i bordi se il contenitore ha spazio libero. Con alignItems: 'center' li centri in verticale.

Prova a cambiare solo row in column. Osserva come cambia la direzione in cui viene distribuito lo spazio.


<a id="scheda-8"></a>

## 8. Da HTML ai componenti nativi

Usa questa tabella per scegliere il componente in base al comportamento desiderato. Per i controlli interattivi, verifica anche il nome e il ruolo annunciati da VoiceOver o TalkBack.

| HTML | React Native | Uso |
| --- | --- | --- |
| `<div>` | `View` | Raggruppa i figli e ne definisce il layout. |
| `<span>` | `Text annidato` | Applica uno stile a parte di una frase. |
| `<p>, <h1>–<h6>` | `Text` | Definisci lo stile del testo. Per un titolo, assegna anche il ruolo accessibile appropriato. |
| `<img>` | `Image` | Passa una risorsa locale o un URI nella prop source. |
| `<button>` | `Button o Pressable` | Usa Button per un’azione standard e Pressable per un controllo personalizzato. |
| `<a>` | `Text o Pressable con Linking` | Per aprire un URL esterno usa Linking.openURL e gestisci gli errori di apertura. |
| `<ul>, <ol>` | `FlatList o ScrollView` | Per liste lunghe usa FlatList. Per pochi elementi può bastare ScrollView. |
| `<form>` | `View con controlli e azioni` | Gestisci i valori, la validazione e l’invio nella schermata. |
| `<input>` | `TextInput` | Configura il tipo di tastiera e la gestione del testo in base al campo. |
| `<textarea>` | `TextInput con multiline` | Consente l’inserimento su più righe. |
| `<select>` | `Picker da @react-native-picker/picker` | Installa il pacchetto se ti occorre un selettore nativo. |
| `<label>` | `Text e nome accessibile` | Mostra un’etichetta e verifica che il lettore di schermo annunci il nome del campo. |
| `<section>, <article>` | `View` | Organizza visivamente il contenuto e assegna i ruoli accessibili pertinenti. |
| `<nav>` | `Navigatore` | Usa stack, tab o drawer secondo la struttura delle destinazioni. |
| `<header>, <footer>` | `View o elementi del navigatore` | Gestisci l’intestazione, il piè di pagina e gli inset della piattaforma. |

<a id="scheda-9"></a>

## 9. Liste con ScrollView e FlatList

Usa ScrollView per pochi elementi di altezza variabile, per esempio i campi di un modulo. Tutti i figli vengono montati. Per un catalogo lungo, FlatList mantiene una finestra di righe intorno all’area visibile.

```jsx
import { FlatList, Text } from 'react-native';

const books = [{ id: '42', title: 'Il barone rampante' }];

export default function Catalog() {
  return (
    <FlatList
      data={books}
      keyExtractor={book => book.id}
      renderItem={({ item }) => <Text>{item.title}</Text>}
      ListEmptyComponent={<Text>Il catalogo è vuoto.</Text>}
    />
  );
}
```

renderItem riceve un oggetto con la proprietà item. Usa un identificatore stabile come chiave: se l’utente filtra o riordina il catalogo, ogni riga resta associata allo stesso libro. Conserva l’eventuale selezione fuori dalla riga, perché una riga lontana dall’area visibile può essere smontata.

[Riferimento di FlatList](https://reactnative.dev/docs/flatlist)


<a id="scheda-10"></a>

## 10. Verifica pratica sulle liste

1. Devi mostrare tre preferenze in un modulo. Come le rendi scorrevoli? Usa una ScrollView con uno spazio verticale delimitato dal layout. Puoi generare le tre righe con map() e una chiave stabile.

2. Il catalogo cresce fino a migliaia di titoli. Quale componente scegli? FlatList, così il numero di righe montate resta legato alla finestra di rendering.

3. Dopo un filtro, la spunta si sposta su un altro libro. Che cosa controlli? Verifica che la chiave e lo stato di selezione usino l’ID del libro. L’indice cambia quando cambia l’ordine dei risultati.


<a id="scheda-11"></a>

## 11. Estrarre componenti riutilizzabili

Se una schermata carica i libri, disegna le righe e apre i dettagli, puoi estrarre BookRow con due props: title e onOpen. La schermata mantiene i dati e conosce il navigatore; la riga si occupa di mostrare un titolo selezionabile.

```jsx
import { Pressable, Text } from 'react-native';

export function BookRow({ title, onOpen }) {
  return (
    <Pressable accessibilityRole="button" onPress={onOpen}>
      <Text>{title}</Text>
    </Pressable>
  );
}
```

Passa una funzione, per esempio onOpen={() => openBook(book.id)}. In questo modo openBook viene eseguita al tocco.


<a id="scheda-12"></a>

## 12. Finestre modali e animazioni

Per espandere una descrizione nella stessa schermata basta il rendering condizionale. Usa Modal quando vuoi presentare un contenuto sopra la schermata, per esempio un pannello di conferma. La prop visible controlla l’apertura; onRequestClose gestisce anche il tasto Indietro di Android.

```jsx
import { useState } from 'react';
import { Button, Modal, Text, View } from 'react-native';

export default function BookPreview() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <View>
      <Button title="Leggi la sinossi" onPress={() => setOpen(true)} />
      <Modal visible={open} transparent animationType="fade" onRequestClose={close}>
        <View style={{ flex: 1, justifyContent: 'center', padding: 24,
          backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <View style={{ backgroundColor: 'white', padding: 20 }}>
            <Text>Un ragazzo decide di vivere sugli alberi.</Text>
            <Button title="Chiudi" onPress={close} />
          </View>
        </View>
      </Modal>
    </View>
  );
}
```

Per una dissolvenza semplice basta animationType="fade". Se coordini più animazioni con Animated, conserva il valore animato in un ref e smonta la finestra quando termina l’animazione di uscita.


<a id="scheda-13"></a>

## 13. Mostrare un’immagine

Importa Image da react-native. Per un file incluso nell’app, passa a require un percorso letterale. Per un’immagine remota, passa un oggetto con uri e riserva lo spazio nel layout con width e height oppure aspectRatio.

```jsx
import { Image } from 'react-native';

export function Cover({ url, title }) {
  return <Image source={{ uri: url }} accessibilityLabel={title}
    accessible resizeMode="contain" style={{ width: 120, height: 180 }} />;
}
```

Con contain vedi la copertina intera. Con cover l’immagine riempie il riquadro e alcune parti possono essere ritagliate.


<a id="scheda-14"></a>

## 14. Configurare la barra di stato

Controlla da quale pacchetto importi StatusBar. Con expo-status-bar usa la prop style; con il componente di react-native usa barStyle. Le icone chiare sono adatte a uno sfondo scuro.

```jsx
import { StatusBar } from 'expo-status-bar';

export function LightIcons() {
  return <StatusBar style="light" />;
}
```

L’equivalente nel core è `<StatusBar barStyle="light-content" />`. Il colore delle icone e lo spazio riservato ai bordi dello schermo sono due aspetti distinti del layout.


<a id="scheda-15"></a>

## 15. Organizzare schermate e componenti

In un progetto con navigazione esplicita, screens può contenere LibraryScreen e BookScreen, mentre components può contenere BookRow e Cover. È una convenzione di progetto. Una schermata rappresenta una destinazione di navigazione, anche quando il suo contenuto è breve.

Tieni lo stato vicino a chi lo usa. Il filtro del catalogo appartiene alla schermata che calcola i risultati. Un indicatore di pressione può restare nel pulsante.


<a id="scheda-16"></a>

## 16. Scegliere tra Button e Pressable

Usa Button per un’azione standard con un testo e una funzione onPress. Se vuoi controllare l’aspetto durante il tocco, usa Pressable: la sua prop style può ricevere una funzione che legge pressed.

```jsx
import { Pressable, Text } from 'react-native';

export function SaveButton({ onSave }) {
  return (
    <Pressable accessibilityRole="button" onPress={onSave}
      style={({ pressed }) => ({ padding: 12, opacity: pressed ? 0.6 : 1 })}>
      <Text>Salva nota</Text>
    </Pressable>
  );
}
```

Se il pulsante mostra soltanto un’icona, assegna un nome accessibile che descriva l’azione, per esempio «Aggiungi luogo».


<a id="scheda-17"></a>

## 17. Rispettare le aree sicure

Fotocamera frontale, barra di stato e area dei gesti possono coprire i controlli vicino ai bordi. Installa react-native-safe-area-context con npx expo install react-native-safe-area-context. In un progetto blank, monta SafeAreaProvider alla radice e usa SafeAreaView dallo stesso pacchetto.

Quando l’intestazione del navigatore gestisce già il bordo superiore, limita edges ai bordi ancora scoperti. Verifica una schermata con il telefono ruotato: il margine da proteggere può spostarsi di lato.

[SafeAreaView e deprecazione del componente core](https://reactnative.dev/docs/safeareaview)


<a id="scheda-18"></a>

## 18. Decidere quando cambiare schermata

Mostra o nascondi un elemento con lo stato locale se l’utente resta nello stesso contesto, come quando apre i filtri. Registra una seconda schermata nello stack quando il dettaglio deve entrare nella cronologia di navigazione.

Nel catalogo, il tocco su un libro apre il dettaglio. Il comando Indietro deve riportare all’elenco precedente. Prova il gesto di sistema o il tasto Indietro oltre al pulsante nell’intestazione.


<a id="scheda-19"></a>

## 19. Annidare e formattare il testo

Un Text annidato in un altro Text può cambiare stile a una parola della frase mantenendo il flusso del testo. Per affiancare un’icona e una frase usa invece una View con flexDirection: 'row'.

```jsx
import { Text } from 'react-native';

export function ReadingStatus() {
  return <Text>Stato: <Text style={{ fontWeight: '700' }}>letto</Text></Text>;
}
```


<a id="scheda-20"></a>

## 20. Adattare il layout e gestire la tastiera

Dentro un componente, useWindowDimensions() restituisce larghezza, altezza e scala del testo. I valori cambiano quando cambia la finestra, anche in modalità schermo diviso. Per decidere se affiancare due colonne, considera lo spazio minimo richiesto dai contenuti.

In un modulo, racchiudi una ScrollView in una KeyboardAvoidingView che occupi lo spazio disponibile. Su iOS puoi partire da behavior="padding". Su Android verifica anche come la finestra dell’app reagisce alla tastiera. L’altezza dell’intestazione può richiedere un keyboardVerticalOffset.

Prova pratica: ingrandisci il testo di sistema, ruota il dispositivo e seleziona l’ultimo campo. Devi poter leggere ciò che scrivi e raggiungere il pulsante di invio.


<a id="scheda-21"></a>

## 21. Navigare con uno stack

In un progetto Expo blank, installa i pacchetti di React Navigation e le dipendenze native. Poi usa il componente seguente come App.js. In un progetto Expo Router il framework gestisce già il contenitore di navigazione.

```sh
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
```

```jsx
import { Button, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();
function Library({ navigation }) {
  return <Button title="Apri il libro" onPress={() => navigation.navigate('Book', { id: '42' })} />;
}
function Book({ route }) {
  return <Text>Libro {route.params.id}</Text>;
}
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Library" component={Library} options={{ title: 'Biblioteca' }} />
        <Stack.Screen name="Book" component={Book} options={{ title: 'Dettaglio' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

Usa lo stesso nome di rotta nella registrazione e nella chiamata a navigate. Passa un ID serializzabile: la destinazione può caricare il record aggiornato. Per un’azione nell’intestazione, configura headerRight nelle options della schermata.

[Native Stack Navigator](https://reactnavigation.org/docs/native-stack-navigator/)


<a id="scheda-22"></a>

## 22. Scegliere tra stato locale, Context e Redux

Prima di scegliere una libreria, chiediti chi legge il dato, chi lo modifica e quanto a lungo deve durare. La bozza di un campo può vivere in useState. Un tema condiviso da più schermate può essere esposto tramite un provider di Context.

Quando più funzioni dell’app aggiornano gli stessi record, Redux Toolkit permette di descrivere gli aggiornamenti con slice e reducer. Context e Redux mantengono dati in memoria. Per ritrovarli dopo la chiusura dell’app occorre salvarli e ripristinarli esplicitamente.


<a id="scheda-23"></a>

## 23. Navigazione annidata e programmatica

In un’app di messaggistica, la tab Chat può contenere uno stack con le schermate Elenco e Conversazione. Dentro lo stack, navigation.navigate('Conversazione', { id }) apre il dettaglio. Se parti dal navigatore padre, indica anche il navigatore figlio.

```js
// Chat è la rotta del navigatore figlio; Conversazione è registrata al suo interno.
navigation.navigate('Chat', {
  screen: 'Conversazione',
  params: { id: 'c42' },
});
```

La destinazione legge route.params.id. In un componente discendente puoi accedere al navigatore con useNavigation(), purché il componente sia montato nel relativo albero di navigazione. Un drawer è utile per destinazioni di primo livello accessibili da un menu laterale.


<a id="scheda-24"></a>

## 24. Gestire un campo di testo

Un TextInput controllato riceve il valore corrente tramite value. onChangeText riceve direttamente la nuova stringa. Usa defaultValue soltanto per inizializzare un campo che poi gestisce il proprio valore.

```jsx
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

export default function Greeting() {
  const [name, setName] = useState('');
  return (
    <View style={{ padding: 16 }}>
      <TextInput accessibilityLabel="Nome" placeholder="Nome"
        value={name} onChangeText={setName} />
      <Text>{name.trim() ? `Ciao, ${name.trim()}!` : 'Come ti chiami?'}</Text>
    </View>
  );
}
```

Mantieni ciò che l’utente digita nello stato. Applica trim() alla validazione o al salvataggio: rimuovere gli spazi a ogni battuta impedirebbe di inserire correttamente un nome composto.


<a id="scheda-25"></a>

## 25. Caricare dati con HTTP

Un’app può chiamare un backend Express, Firebase o un altro servizio raggiungibile tramite HTTPS. Su un telefono fisico, localhost indica il telefono. Durante lo sviluppo usa un indirizzo del computer raggiungibile dal dispositivo.

```js
export async function fetchBook(baseUrl, id, signal) {
  const response = await fetch(`${baseUrl}/books/${encodeURIComponent(id)}`, { signal });
  if (!response.ok) throw new Error(`Richiesta fallita: HTTP ${response.status}`);
  return response.json();
}
```

fetch distingue un errore di rete da una risposta HTTP con stato 404 o 500. In questi ultimi casi la Promise può risolversi: controlla response.ok. Mostra stati distinti per caricamento, risultato vuoto ed errore. Se avvii la richiesta in un effetto, usa AbortController nel cleanup e ignora l’annullamento quando aggiorni la schermata.


<a id="scheda-26"></a>

## 26. Autenticazione e ripristino della sessione

All’avvio mostra una schermata di caricamento mentre ripristini la sessione. Dopo l’accesso, il backend rilascia le credenziali previste dal tuo sistema. Il client può quindi richiedere le risorse protette; il backend verifica il token e l’autorizzazione per ogni richiesta.

![Autenticazione e ripristino della sessione — figura 7](media/image19.png)

Su Android e iOS, expo-secure-store permette di conservare piccoli valori sensibili, come un token di sessione. La presenza di un valore sul dispositivo non ne prova la validità. Gestisci scadenza, rinnovo e revoca secondo il contratto del backend. Per preferenze prive di segreti puoi usare un archivio non cifrato come AsyncStorage.

![Autenticazione e ripristino della sessione — figura 8](media/image3.png)

Dichiara le schermate disponibili in base allo stato della sessione. Quando cambia lo stato, React Navigation può rimuovere lo stack precedente. Dopo il logout, verifica che il tasto Indietro non riapra un’area privata. Cancella le credenziali locali e revoca la sessione sul server quando il servizio lo prevede.

[Flusso di autenticazione con React Navigation](https://reactnavigation.org/docs/auth-flow/)

[Archiviazione sicura con Expo](https://docs.expo.dev/versions/latest/sdk/securestore/)


<a id="scheda-27"></a>

## 27. Fotocamera, posizione, mappe e SQLite

Costruisci una piccola rubrica di luoghi. Registra due schermate: AllPlaces mostra i luoghi salvati, AddPlace raccoglie titolo, immagine e coordinate. All’apertura del dettaglio passa l’ID del luogo. Il nome della rotta deve coincidere con quello registrato nello stack.

![Fotocamera, posizione, mappe e SQLite — figura 9](media/image12.png)

Nel navigatore puoi aggiungere un pulsante all’intestazione di AllPlaces. Questo frammento presuppone che Stack, AllPlaces, AddPlace e Button siano già definiti o importati.

```jsx
<Stack.Navigator>
  <Stack.Screen name="AllPlaces" component={AllPlaces}
    options={({ navigation }) => ({
      title: 'Luoghi',
      headerRight: () => <Button title="Aggiungi" onPress={() => navigation.navigate('AddPlace')} />,
    })} />
  <Stack.Screen name="AddPlace" component={AddPlace} options={{ title: 'Nuovo luogo' }} />
</Stack.Navigator>
```

![Fotocamera, posizione, mappe e SQLite — figura 10](media/image9.png)

![Fotocamera, posizione, mappe e SQLite — figura 11](media/image1.png)

### Acquisire una foto e la posizione

Installa i moduli richiesti dall’esercizio. Configura i plugin e le descrizioni dei permessi previste dalla tua build. Chiedi il permesso al momento dell’azione, sia su Android sia su iOS. Se l’utente lo nega, lascia disponibili i campi che può compilare a mano.

```sh
npx expo install expo-image-picker expo-location react-native-maps expo-sqlite
```

```js
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

export async function takePhoto() {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) return { status: 'denied' };
  const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });
  if (result.canceled) return { status: 'canceled' };
  return { status: 'ok', uri: result.assets[0].uri };
}

export async function readCoordinates() {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (!permission.granted) return null;
  const { coords } = await Location.getCurrentPositionAsync({});
  return { latitude: coords.latitude, longitude: coords.longitude };
}
```

Gestisci anche gli errori delle due operazioni nella schermata. getCurrentPositionAsync legge una posizione singola. Per seguire gli spostamenti, avvia una sottoscrizione e rimuovila quando smetti di usarla. Se vuoi conservare la foto, copia il file in una directory persistente dell’app prima di registrare l’URI nel database.

[Acquisire immagini con Expo](https://docs.expo.dev/versions/latest/sdk/imagepicker/)

[Posizione e geocodifica inversa](https://docs.expo.dev/versions/latest/sdk/location/)

### Mostrare il punto sulla mappa

Passa le coordinate a MapView e Marker di react-native-maps. Assegna un’altezza alla mappa. initialRegion imposta la vista iniziale; per seguire successive selezioni, controlla region oppure usa i metodi della mappa. Se converti le coordinate in un indirizzo, gestisci anche l’assenza di risultati.

```jsx
import MapView, { Marker } from 'react-native-maps';

export function PlaceMap({ point }) {
  if (!point) return null;
  return (
    <MapView style={{ height: 240 }}
      initialRegion={{ ...point, latitudeDelta: 0.02, longitudeDelta: 0.02 }}>
      <Marker coordinate={point} />
    </MapView>
  );
}
```

### Salvare e ricaricare un luogo

SQLite conserva i record sul dispositivo dopo il riavvio. Lo stato React mantiene in memoria i risultati da mostrare. Nel modulo seguente, chiama e attendi init() all’avvio. Il titolo è obbligatorio; foto, indirizzo e coordinate possono mancare. Associa i valori ai segnaposto SQL, anche quando il titolo contiene un apostrofo.

```js
import { openDatabaseAsync } from 'expo-sqlite';

const database = openDatabaseAsync('places.db');

export async function init() {
  const db = await database;
  await db.execAsync(`CREATE TABLE IF NOT EXISTS places (
    id INTEGER PRIMARY KEY, title TEXT NOT NULL, imageUri TEXT,
    address TEXT, lat REAL, lng REAL
  )`);
}

export async function insertPlace({ title, imageUri = null, address = null, lat = null, lng = null }) {
  const db = await database;
  const name = title.trim();
  if (!name) throw new Error('Inserisci un titolo.');
  const result = await db.runAsync(
    'INSERT INTO places (title, imageUri, address, lat, lng) VALUES (?, ?, ?, ?, ?)',
    name, imageUri, address, lat, lng
  );
  return result.lastInsertRowId;
}

export async function fetchPlaces() {
  return (await database).getAllAsync('SELECT * FROM places ORDER BY id DESC');
}

export async function fetchPlaceDetails(id) {
  return (await database).getFirstAsync('SELECT * FROM places WHERE id = ?', id);
}
```

L’esempio presuppone un database nuovo. CREATE TABLE IF NOT EXISTS conserva la struttura di una tabella già presente: se modifichi i vincoli di un’app distribuita, prevedi una migrazione. getFirstAsync restituisce null quando il record è assente. Prova a salvare «L’Aquila», chiudi l’app e verifica che la scheda sia ancora leggibile al riavvio.

[API asincrone di Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)


<a id="scheda-28"></a>

## 28. Sviluppare con i progetti nativi

Se gestisci direttamente Android e iOS, prepara Android Studio e l’SDK Android per il primo progetto. Per compilare localmente il progetto iOS occorrono macOS e Xcode. Verifica nella documentazione della tua versione i requisiti della toolchain.

![Sviluppare con i progetti nativi — figura 12](media/image5.png)

Metro serve il codice JavaScript durante lo sviluppo. Fast Refresh aggiorna molte modifiche ai componenti sia nei progetti con Expo sia in quelli gestiti direttamente. Ricompila l’app quando cambi codice nativo, una dipendenza nativa o una configurazione incorporata nel binario.

![Sviluppare con i progetti nativi — figura 13](media/image20.png)


<a id="scheda-29"></a>

## 29. Preparare e pubblicare una build

Prima di generare una build di distribuzione, scegli identificatori stabili per l’app e verifica icone, permessi e configurazione del backend di produzione. Prova il percorso principale su una build interna.

![Preparare e pubblicare una build — figura 14](media/image4.png)

In un progetto Expo controlla android.package e ios.bundleIdentifier. Distingui la versione visibile all’utente dai numeri usati per identificare la build: versionCode su Android e buildNumber su iOS. Verifica se il progetto gestisce questi valori localmente o tramite EAS.

![Preparare e pubblicare una build — figura 15](media/image2.png)

Con EAS CLI installata e un account configurato, prepara i profili e avvia la compilazione. Puoi scegliere android, ios oppure all per entrambe le piattaforme.

```sh
eas build:configure
eas build --platform all --profile production
```

![Preparare e pubblicare una build — figura 16](media/image11.png)

La firma identifica il soggetto che distribuisce il binario. Per iOS configura le credenziali e il profilo richiesti dalla destinazione. Per Android verifica la configurazione della chiave di firma prevista dal canale di distribuzione.

![Preparare e pubblicare una build — figura 17](media/image10.png)

![Preparare e pubblicare una build — figura 18](media/image8.png)

Una build completata produce un artefatto. Per pubblicarlo devi ancora inviarlo allo store, completare la scheda dell’app e seguire il processo di revisione o rilascio previsto. Controlla il comportamento con una nuova installazione e con un aggiornamento dalla versione precedente.

[Configurare la prima build con EAS](https://docs.expo.dev/build/setup/)


<a id="scheda-30"></a>

## 30. Notifiche locali e push

Un promemoria locale viene programmato sul dispositivo. Una notifica push parte da un servizio remoto. Scegli il primo per ricordare una scadenza già nota all’app; scegli la seconda per avvisare di un evento che si verifica sul server.

![Notifiche locali e push — figura 19](media/image13.png)

Installa expo-notifications con npx expo install expo-notifications e configura il relativo plugin nell’app config. Le modifiche native richiedono una nuova build. Per il percorso push usa una development build compatibile e configura le credenziali della piattaforma.

![Notifiche locali e push — figura 20](media/image7.png)

Su Android crea il canale prima di richiedere il permesso o il token. Chiedi il consenso quando l’utente attiva la funzione. Se lo nega, l’app deve restare utilizzabile.

![Notifiche locali e push — figura 21](media/image18.png)

Per provare un promemoria locale, dopo aver ottenuto i permessi, programma una singola notifica. Se l’app è in primo piano, configura anche il comportamento di presentazione con setNotificationHandler.

```js
import * as Notifications from 'expo-notifications';

export function remindInOneMinute() {
  return Notifications.scheduleNotificationAsync({
    content: { title: 'Lettura', body: 'È il momento di riprendere il libro.' },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 60,
    },
  });
}
```

![Notifiche locali e push — figura 22](media/image23.png)

![Notifiche locali e push — figura 23](media/image6.png)

![Notifiche locali e push — figura 24](media/image15.png)

Per Expo Push Service ottieni il token con getExpoPushTokenAsync({ projectId }) e invialo al tuo backend. Il backend invia il messaggio al servizio push e controlla le ricevute. Mantieni aggiornati i token associati ai dispositivi.

![Notifiche locali e push — figura 25](media/image16.png)

addNotificationReceivedListener osserva la ricezione mentre l’app è in esecuzione. addNotificationResponseReceivedListener gestisce l’interazione dell’utente. Se una notifica apre l’app da chiusa, recupera anche l’ultima risposta all’avvio. Rimuovi le sottoscrizioni nel cleanup dell’effetto. Verifica separatamente primo piano, sfondo e avvio da app chiusa.

[Configurare la consegna push](https://docs.expo.dev/push-notifications/push-notifications-setup/)

[Trigger e listener di expo-notifications](https://docs.expo.dev/versions/latest/sdk/notifications/)
