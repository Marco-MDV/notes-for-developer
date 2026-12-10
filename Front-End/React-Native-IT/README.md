# React Native · Guida pratica in italiano

[Scarica il documento Word completo](Guida-React-Native.docx) · [Apri i tre esempi eseguibili](../React-Native.md#run-the-examples)

## Indice

1. [Che cos’è React Native](#scheda-1)
2. [Come funziona il rendering](#scheda-2)
3. [Expo e progetti nativi](#scheda-3)
4. [Creare un progetto](#scheda-4)
5. [Struttura del progetto](#scheda-5)
6. [Componenti e stili](#scheda-6)
7. [Flexbox](#scheda-7)
8. [Da HTML a React Native](#scheda-8)
9. [Liste con ScrollView e FlatList](#scheda-9)
10. [Quiz sulle liste](#scheda-10)
11. [Dividere i componenti](#scheda-11)
12. [Modali e animazioni](#scheda-12)
13. [Immagini](#scheda-13)
14. [Barra di stato](#scheda-14)
15. [Organizzare le schermate](#scheda-15)
16. [Pulsanti](#scheda-16)
17. [Safe area](#scheda-17)
18. [Passare da una schermata all’altra](#scheda-18)
19. [Testo annidato](#scheda-19)
20. [Interfacce adattive](#scheda-20)
21. [Navigazione con uno stack](#scheda-21)
22. [Redux e Context](#scheda-22)
23. [Navigazione programmatica](#scheda-23)
24. [Gestire gli input](#scheda-24)
25. [Richieste HTTP](#scheda-25)
26. [Autenticazione](#scheda-26)
27. [Fotocamera, posizione, mappe e SQLite](#scheda-27)
28. [Sviluppare senza Expo](#scheda-28)
29. [Pubblicare l’app](#scheda-29)
30. [Notifiche locali e push](#scheda-30)

<a id="scheda-1"></a>

## 1. Che cos’è React Native

[Guida ed esempi su GitHub](<https://github.com/Marco-MDV/notes-for-developer/blob/main/Front-End/React-Native.md>)

React Native ti permette di scrivere schermate Android e iOS con componenti React. Se conosci React sul web, ritrovi props, stato e hook. Per disporre una scheda sullo schermo parti da View, per mostrarne il titolo usa Text e per renderla interattiva usa Pressable.
[Documentazione ufficiale](<https://reactnative.dev/docs/getting-started>)



![Che cos’è React Native — figura 1](media/image24.png)

<a id="scheda-2"></a>

## 2. Come funziona il rendering

Quando cambia lo stato, React calcola quali elementi aggiornare. Il renderer di React Native applica le modifiche alle viste della piattaforma. Metro prepara il codice JavaScript durante lo sviluppo. Una dipendenza con nuovo codice nativo richiede una build che la includa.



![Come funziona il rendering — figura 2](media/image21.png)





![Come funziona il rendering — figura 3](media/image14.png)

<a id="scheda-3"></a>

## 3. Expo e progetti nativi

Expo è un framework per React Native. Expo Go permette di provare i moduli inclusi nel suo client. Una development build è una copia di sviluppo della tua app e può includere moduli nativi scelti da te. Puoi anche gestire direttamente i progetti Android e iOS.
[Documentazione ufficiale](<https://docs.expo.dev/develop/development-builds/introduction/>)



![Expo e progetti nativi — figura 4](media/image22.png)

<a id="scheda-4"></a>

## 4. Creare un progetto

Per seguire gli esempi con App.js, installa Node.js LTS e crea un progetto con il template blank. Esegui i tre comandi in sequenza.
```sh
npx create-expo-app@latest NoteMobile --template blank
cd NoteMobile
npx expo start
```
[Documentazione ufficiale](<https://docs.expo.dev/get-started/create-a-project/>)

scarica [Node](<https://nodejs.org/en/>) sul pc
vai sul sito uffciale di [react native](<https://reactnative.dev/>) 
esegui il comando “npx create-expo-app@latest” → fare “cd NomeDelProgetto” → ed in seguito fare “npx expo start” 
per avviare il programma puoi 


![Creare un progetto — figura 5](media/image17.png)

<a id="scheda-5"></a>

## 5. Struttura del progetto

Apri package.json per vedere script e dipendenze, app.json per nome, icona e configurazione nativa, assets per le risorse. Nel template blank modifica App.js. In un progetto Expo Router cerca la directory delle route (app o src/app) e il suo _layout.tsx. Modifica un testo nella schermata iniziale e verifica il risultato con Fast Refresh.

<a id="scheda-6"></a>

## 6. Componenti e stili

Per applicare uno stile, passa un oggetto alla prop style. Per riusarlo, assegna un nome alla regola con StyleSheet.create. Esempio: const styles = StyleSheet.create({ container: { padding: 16 } }); poi usa &lt;View style={styles.container}>. In un array di stili, l’ultima regola ha precedenza sulle proprietà ripetute.

Tieni presente che non puoi usare il “div” poiché manca il DOM, dispetto di quando sviluppi nella parte web, qui devi usare i componenti di react native che so uguali ma con altra nomenclatura. 
Parallelismi tra componenti in base alle situazioni 


![Componenti e stili — figura 6](media/image24.png)


[qui](<https://reactnative.dev/docs/components-and-apis>) puoi trovare i componenti di react native.
Quando parli di personalizzazione di un app non parli di CSS ma di due strade Inline Styles (dove passi uno stile come props) e di StyleSheet Objects che è scritto in Javascript anche se è ispirato al CSS come sintassi.
Le sintassi sono diverse fra Inline Styles e StyleSheet Objects, la prima utilizza la proprietà “style” come proprietà da mettere nell’elemento e scriverci direttamente dentro esempio
&lt;Text style={{margin:16}}/>
 (come se fosse proprio lo style in line che usavi nel css degli elementi html) mentre lo StyleSheet Objects è la creazione di un oggetto con la sintassi:

“
const styles = StyleSheet.create({
container: {
…
}
})
”
all’interno puoi mettere più oggetti oltre conainer e li richiami con la sintassi nell’oggetto style={styles.container}

aggiunte:
per i colori clicca [qui](<https://reactnative.dev/docs/colors>)
per vedere le proprietà di view clicca [qui](<https://reactnative.dev/docs/view>)
per vedere le props che puoi passare in style clicca [qui](<https://reactnative.dev/docs/view-style-propshttps://reactnative.dev/docs/view-style-props>)

<a id="scheda-7"></a>

## 7. Flexbox

In una View i figli si dispongono in colonna per impostazione predefinita. Con flexDirection: 'row' l’asse principale diventa orizzontale. justifyContent distribuisce lo spazio lungo quell’asse, alignItems agisce sull’asse trasversale. Prova a invertire row e column in una View con due pulsanti.

<a id="scheda-8"></a>

## 8. Da HTML a React Native

| HTML (React Web) | React Native | Note |
| --- | --- | --- |
| &lt;div> | &lt;View> | Contenitore generico (layout, box, wrapper ecc.) |
| &lt;span> | &lt;Text> | In React Native anche testi inline vanno dentro &lt;Text> |
| &lt;p> / &lt;h1>-&lt;h6> | &lt;Text> | Non ci sono heading tag. Usi &lt;Text> con stili diversi (fontSize, fontWeight) |
| &lt;img> | &lt;Image> | Serve una source (da URI o require) |
| &lt;button> | &lt;Pressable> / &lt;TouchableOpacity> / &lt;Button> | Meglio Pressable o TouchableOpacity per massimo controllo |
| &lt;a> | &lt;Text onPress> + Linking API | Non esiste &lt;a>, si usa &lt;Text> con onPress e Linking.openURL() |
| &lt;ul> / &lt;ol> | &lt;FlatList> / &lt;ScrollView> + &lt;Text> | Niente lista semantica. Usa FlatList per liste dinamiche |
| &lt;form> | Manuale (non esiste &lt;form>) | Usi &lt;TextInput>, state, e funzioni per gestire il submit |
| &lt;input> | &lt;TextInput> | Per inserire testo. Supporta secureTextEntry, keyboardType, placeholder ecc. |
| &lt;textarea> | &lt;TextInput multiline={true}> | Stesso componente con multiline a true |
| &lt;select> | Picker da @react-native-picker/picker | Non esiste nativamente, usa librerie come react-native-picker-select |
| &lt;label> | Testo &lt;Text> sopra o vicino all’input | Nessun elemento label nativo |
| &lt;section> / &lt;article> | &lt;View> | Strutture semantiche non esistono. Usa &lt;View> e gestisci con stili |
| &lt;nav> | &lt;View> + librerie navigazione | Per navigazione usa react-navigation o simili |
| &lt;header> / &lt;footer> | &lt;View> | Non esistono semanticamente, ma li puoi ricreare come layout con &lt;View> |

<a id="scheda-9"></a>

## 9. Liste con ScrollView e FlatList

Una ScrollView monta tutti i figli. È adatta a un modulo breve. Con una lista lunga usa FlatList, che monta le righe in una finestra intorno all’area visibile. renderItem riceve un oggetto: estrai item per accedere ai tuoi dati. Usa una chiave stabile anche quando filtri o riordini la lista.

```jsx
const books = [{ id: '42', title: 'Il barone rampante' }];
<FlatList data={books} keyExtractor={item => item.id}
  renderItem={({ item }) => <Text>{item.title}</Text>} />
[Documentazione ufficiale](<https://reactnative.dev/docs/flatlist>)
```

<a id="scheda-10"></a>

## 10. Quiz sulle liste

Prova a rispondere prima di leggere la soluzione.
Come trasformi un piccolo array in componenti? Con map(), assegnando una key stabile a ogni figlio.
Come fai scorrere un modulo più alto dello schermo? Racchiudilo in una ScrollView con altezza delimitata dal layout.
Quale componente scegli per un lungo catalogo? FlatList, perché mantiene montata solo una finestra di righe.

<a id="scheda-11"></a>

## 11. Dividere i componenti

Estrai un componente quando puoi descriverne il compito con una frase. Per esempio BookRow riceve title e onOpen e disegna una riga. LibraryScreen possiede l’elenco, sceglie la chiave e decide quale dettaglio aprire.

<a id="scheda-12"></a>

## 12. Modali e animazioni

Tieni presente in scenari come un pulsante che fa si che ci sia la comparsa, senza animazione, di un elemento puoi anche impostare un model facendo si che l’animazione che vuoi impostare sia più fluida.


con modal:
```
import React, { useState, useRef, useEffect } from 'react';
import { Modal, View, Text, Pressable, Animated, StyleSheet } from 'react-native';

export default function ModalExample() {
  const [visible, setVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const openModal = () => {
    setVisible(true);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeModal = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setVisible(false));
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={openModal}>
        <Text style={styles.button}>Apri Modal</Text>
      </Pressable>

      <Modal transparent visible={visible} onRequestClose={closeModal} animationType="none">
        <Animated.View style={[styles.modalOverlay, { opacity: fadeAnim }]}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>Ciao! Sono un Modal</Text>
            <Pressable onPress={closeModal}>
              <Text style={styles.button}>Chiudi</Text>
            </Pressable>
          </View>
        </Animated.View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  button: { fontSize: 18, color: 'blue', padding: 10 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalText: { fontSize: 20, marginBottom: 10 },
});
```

senza modal:
```
import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function ConditionalViewExample() {
  const [showBox, setShowBox] = useState(false);

  return (
    <View style={styles.container}>
      <Pressable onPress={() => setShowBox(prev => !prev)}>
        <Text style={styles.button}>
          {showBox ? 'Nascondi Box' : 'Mostra Box'}
        </Text>
      </Pressable>

      {showBox && (
        <View style={styles.box}>
          <Text style={styles.boxText}>Sono una view condizionale 🎉</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  button: { fontSize: 18, color: 'green', padding: 10 },
  box: {
    marginTop: 20,
    backgroundColor: '#eee',
    padding: 20,
    borderRadius: 8,
  },
  boxText: { fontSize: 16 },
});
```

<a id="scheda-13"></a>

## 13. Immagini

Importa Image da react-native. Per un file incluso nell’app usa source={require('./assets/logo.png')}. Per una risorsa remota usa source={{ uri: imageUrl }} e assegna dimensioni o aspectRatio. Con resizeMode="contain" mantieni l’intera immagine visibile.

<a id="scheda-14"></a>

## 14. Barra di stato

Con import { StatusBar } from 'expo-status-bar' usa &lt;StatusBar style="light" /> per le icone chiare su sfondo scuro. Il componente omonimo di react-native usa barStyle="light-content". Scegli la prop in base all’import.

<a id="scheda-15"></a>

## 15. Organizzare le schermate

Raccogli in screens le schermate registrate nel navigatore e in components gli elementi riutilizzabili. Anche un componente piccolo può possedere stato locale, come il testo temporaneo di un campo di ricerca.

<a id="scheda-16"></a>

## 16. Pulsanti

Button espone title e onPress per un’azione standard. Per una riga con icona e titolo usa Pressable, assegna accessibilityRole="button" e applica uno stile quando pressed è true. Dai ai pulsanti con sola icona un nome tramite accessibilityLabel.

<a id="scheda-17"></a>

## 17. Safe area

Installa il pacchetto con npx expo install react-native-safe-area-context. In un’app blank monta SafeAreaProvider alla radice e importa SafeAreaView dallo stesso pacchetto. Il padding segue gli inset di sistema anche dopo una rotazione. Se il navigatore protegge già l’header, applica solo i bordi che restano scoperti. Il componente SafeAreaView del core è deprecato.
[Documentazione ufficiale](<https://reactnative.dev/docs/safeareaview>)

<a id="scheda-18"></a>

## 18. Passare da una schermata all’altra

Usa lo stato locale per mostrare e nascondere una parte della stessa schermata. Per un percorso elenco → dettaglio, registra due schermate nello stack: il navigatore gestisce la cronologia e il tasto Indietro.

<a id="scheda-19"></a>

## 19. Testo annidato

Racchiudi il testo visibile in Text. Puoi annidare un secondo Text per evidenziare una parola mantenendola sulla stessa riga. Per affiancare un’icona e una frase usa una View con flexDirection: 'row'.

<a id="scheda-20"></a>

## 20. Interfacce adattive

Leggi const { width, fontScale } = useWindowDimensions() dentro il componente. Il valore viene aggiornato quando cambia la finestra. Decidi se affiancare due colonne in base alla larghezza disponibile e prova anche il testo ingrandito. Per un modulo prova KeyboardAvoidingView con flex: 1 e behavior="padding" su iOS, con una ScrollView interna. Controlla che l’ultimo campo resti raggiungibile con la tastiera aperta.

<a id="scheda-21"></a>

## 21. Navigazione con uno stack

Nel template Expo blank installa i pacchetti JavaScript con npm install @react-navigation/native @react-navigation/native-stack e i moduli nativi con npx expo install react-native-screens react-native-safe-area-context. Sostituisci App.js con questo esempio.

```jsx
import { Button, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function Library({ navigation }) {
  return <Button title="Apri libro 42"
    onPress={() => navigation.navigate('Book', { id: '42' })} />;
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

Passa l’ID del libro nei parametri. La schermata di dettaglio può così caricare il record aggiornato. Usa lo stack per i dettagli, le tab per sezioni principali e il drawer per un menu laterale. Per un’azione nell’intestazione usa options.headerRight. In un progetto Expo Router il contenitore di navigazione è già gestito dal framework.
[Documentazione ufficiale](<https://reactnavigation.org/docs/native-stack-navigator/>)

<a id="scheda-22"></a>

## 22. Redux e Context

Per il testo di un input basta useState. Per condividere una preferenza tra più schermate, esponi valore e setter tramite un Context e avvolgi il navigatore con il provider. Per più flussi di aggiornamento condivisi, Redux Toolkit offre slice e reducer. La persistenza su disco richiede un passaggio esplicito.

<a id="scheda-23"></a>

## 23. Navigazione programmatica

Una tab «Chat» può contenere uno stack con elenco e conversazione. Dal componente registrato nello stack chiama navigation.navigate('Conversation', { id }) e leggi route.params.id nel dettaglio. In un componente discendente puoi ottenere navigation con useNavigation().

<a id="scheda-24"></a>

## 24. Gestire gli input

TextInput passa direttamente la stringa a onChangeText. Per un campo controllato collega value allo stato. defaultValue serve solo per il valore iniziale di un campo non controllato.

```jsx
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

export default function App() {
  const [name, setName] = useState('');
  return <View style={{ padding: 24 }}>
    <TextInput accessibilityLabel="Nome" placeholder="Nome" value={name} onChangeText={setName} />
    <Text>{name.trim() ? `Ciao, ${name.trim()}!` : 'Come ti chiami?'}</Text>
  </View>;
}
```

<a id="scheda-25"></a>

## 25. Richieste HTTP

Da un’app puoi chiamare un backend Express o Firebase tramite HTTPS. Con fetch controlla response.ok prima di leggere response.json(): una risposta HTTP 404 risolve comunque la Promise. Mostra caricamento, risultato vuoto ed errore con possibilità di riprovare. Su un telefono fisico localhost indica il telefono stesso.

<a id="scheda-26"></a>

## 26. Autenticazione

Al riavvio mostra una schermata di caricamento mentre ripristini la sessione. Per piccoli token sensibili su iOS e Android puoi usare expo-secure-store. Il server verifica validità e scadenza del token e i permessi per ogni risorsa. Al logout cancella le credenziali locali e invalida la sessione sul server se il backend lo prevede.
[Documentazione ufficiale](<https://docs.expo.dev/versions/latest/sdk/securestore/>)

Risorsa utile su [github](<https://github.com/academind/react-native-practical-guide-code/tree/11-auth/code/01-starting-code>) 
Gli argomenti che vedrai sono:

Signing Users Up & Logging In

Managing Authentication Status

Storing Authentication Status on the Device


schema teorico di come funziona il trust del login:


![Autenticazione — figura 7](media/image19.png)



si possono usare vari tipi di backend per il riconoscimenti, firebase è quello più comodo per interfaccia e praticità ma i processi rimangono sempre gli stessi, questa è una piccola lista:


![Autenticazione — figura 8](media/image3.png)

<a id="scheda-27"></a>

## 27. Fotocamera, posizione, mappe e SQLite

Chiedi il permesso quando l’utente sceglie di scattare la foto o usare la posizione. Gestisci rifiuto e annullamento mantenendo compilabile il resto del modulo. Per conservare una foto dopo il riavvio copia prima il file dalla cache in una directory persistente dell’app e salva l’URI nel database.
[Documentazione ufficiale](<https://docs.expo.dev/versions/latest/sdk/sqlite/>)

funzioni:
AddPlace + navigation:
1. installa navigation e importa “NavigationContainer” da “@react-navigation/native”
2. importare anche “createNativeStackNavigator” da “react-navigation/native-stack”
3. l’ipotetica struttura dovrebbe essere:
import AllPlaces from “./screens/AllPlaces”
import AddPlace from “./screens/AddPlace”

const Stack = createNativeStackNavigator()
export default function App(){
 return (
	&lt;>
	 &lt;StatusBar style=’dark’/>
	 &lt;NavigationContainer>
		&lt;Stack.Navigator>
			&lt;Stack.Screen name=”AllPlaces” component={AllPlaces}/>				&lt;Stack.Screen name=”AddPlace” component={AddPlace}/>
		&lt;/Stack.Navigator>
	 &lt;/NavigationContainer>
	&lt;/> 
  )
}



![Fotocamera, posizione, mappe e SQLite — figura 9](media/image12.png)



così facendo stai creando una struttura per una navigazione dinamica, ma il passo successivo è creare il componente che porta alla raggiungere il posto:

- creare il bottone che useremo dopo:
import {Pressable} from ‘react-native’;
import {Ionicons} from’@expo/vector-icons’;

function IconButton({icon, size, color, onPress}){
	return &lt;Pressable 
		style={({pressed})=>[styles.button, pressed && styles.pressed]}
		onPress={onPress}> 
		&lt;Ionicons name={icon} size={size} color={color}/>
	&lt;/Pressable>
}

export default IconButton;

const styles = StyleSheet.create({
 button:{
  padding: 8,
  margin:4,
  justifyContent: ‘center’,
  alignItems: ‘center’
 },
 pressed:{
  opacity:0.7	
 }
});

ora torniamo nel componente iniziale e passiamo la proprietà per poter navigare tra le pagine:
import AllPlaces from “./screens/AllPlaces”
import AddPlace from “./screens/AddPlace”
import IconButton from “./components/UI/IconButton”

const Stack = createNativeStackNavigator()
export default function App(){
 return (
	&lt;>
	 &lt;StatusBar style=’dark’/>
	 &lt;NavigationContainer>
		&lt;Stack.Navigator>
			&lt;Stack.Screen 
				name=”AllPlaces” 
				component={AllPlaces}
				options={({navigation})=>({
				  headerRight:({tintColor})=>(
				   &lt;IconButton
				    icon=”add”
				    size={24}
				    color={tintColor}
					onPress={()=>navigation.navigate(‘AddPlace’)}
				   />
				),
			})}
		/>
			&lt;Stack.Screen name=”AddPlace” component={AddPlace}/>
		&lt;/Stack.Navigator>
	 &lt;/NavigationContainer>
	&lt;/> 
  )
}

quindi si passa da avere solo questa scritta “No places added yet - start adding some!” ad avere anche un bottone in alto a desta che se lo si tocca ti sposta alla pagina:


![Fotocamera, posizione, mappe e SQLite — figura 10](media/image9.png)




![Fotocamera, posizione, mappe e SQLite — figura 11](media/image1.png)


quando vuoi cambiare il nome dell'interazione della pagina ad esempio da questo:
import AllPlaces from “./screens/AllPlaces”
import AddPlace from “./screens/AddPlace”
import IconButton from “./components/UI/IconButton”

const Stack = createNativeStackNavigator()
export default function App(){
 return (
	&lt;>
	 &lt;StatusBar style=’dark’/>
	 &lt;NavigationContainer>
		&lt;Stack.Navigator>
			&lt;Stack.Screen 
				name=”AllPlaces” 
				component={AllPlaces}
				options={({navigation})=>({
				  headerRight:({tintColor})=>(
				   &lt;IconButton
				    icon=”add”
				    size={24}
				    color={tintColor}
					onPress={()=>navigation.navigate(‘AddPlace’)}
				   />
				),
			})}
		/>
			&lt;Stack.Screen name=”AddPlace” component={AddPlace}/>
		&lt;/Stack.Navigator>
	 &lt;/NavigationContainer>
	&lt;/> 
  )
}


lo vuoi rendere questo:
import AllPlaces from “./screens/AllPlaces”
import AddPlace from “./screens/AddPlace”
import IconButton from “./components/UI/IconButton”

const Stack = createNativeStackNavigator()
export default function App(){
 return (
	&lt;>
	 &lt;StatusBar style=’dark’/>
	 &lt;NavigationContainer>
		&lt;Stack.Navigator>
			&lt;Stack.Screen 
				name=”AllPlaces” 
				component={AllPlaces}
				options={({navigation})=>({
				  headerRight:({tintColor})=>(
				   &lt;IconButton
				    icon=”add”
				    size={24}
				    color={tintColor}
					onPress={()=>navigation.navigate(‘AddPlace’)}
				   />
				),
			})}
		/>
			&lt;Stack.Screen 
				name=”AddPlace” 
				component={AddPlace}
				options={{
					title: “Add a new place”
				}}
			/>
		&lt;/Stack.Navigator>
	 &lt;/NavigationContainer>
	&lt;/> 
  )
}


così che al posto di “AddPlace” vedi “Add a new place” nell'interazione una volta che clicchi il pulsante più.
Se non usi framework per lo stile puoi creare un file js che contiene un oggetto con tutti i colori che ti servono per poi invocarlo quando ti serve nel documento dove lavori.
per dare il permesso all’utente di inserire del testo in un campo devi usare il frammento &lt;TextInput/> e devi ovviamente usare lo “useState” di react per immagazzinare i dati e le altre classi viste per implementare più valore.
per invocare una feature del dispositivo puoi usare i modelli expo che in genere sono compatibili sia per android che per ios e web.
Una volta scaricato il pacchetto devi configurare il file app.json aggiungendo i permessi che va ad influenzare.
esempio di struttura di come si invoca il componente camera di expo:
import { Button, View } from 'react-native';
import { launchCameraAsync } from 'expo-image-picker';

function ImagePicker() {
async function takeImageHandler() {
const image = await launchCameraAsync({
allowsEditing: true,
aspect: [16, 9],
quality: 0.5,
});
console. log(image);
}

return (
&lt;View>
&lt;View>&lt;/View>
&lt;Button title="Take Image" onPress={takeImageHandler} />
&lt;/View>
);

considera che da android così va ma da ios no per una questione di permessi.
per farla andare anche su ios devi introdurre un componente nativo di expo che sarebbe: useCameraPermissions()
che in pratica fa uscire un banner di consenso della camera nell’app.
la sintassi giusta è:
const [cameraPermissionInformation, requestPermission]=useCameraPermissions();
async function verifyPermissions()
if (cameraPermissionInformation.status === PermissionStatus. UNDETERMINED) {
const permissionResponse = await requestPermission();

return permissionResponse.granted;

}

if (cameraPermissionInformation.status === PermissionStatus.DENIED) {
Alert.alert(
'Insufficient Permissions!',
'You need to grant camera permissions to use this app.'
);
return false;
};

return true;
}

async function takeImageHandler() {
const hasPermission = await verifyPermissions();
if (!hasPermission) {
return;
}
const image = await launchCameraAsync({
allowsEditing: true,
aspect: [16, 9],
quality: 0.5,
});
console. log(image);
}
function ImagePicker() {
async function takeImageHandler() {
const image = await launchCameraAsync({
allowsEditing: true,
aspect: [16, 9],
quality: 0.5,
});
console. log(image);
}

return (
&lt;View>
&lt;View>&lt;/View>
&lt;Button title="Take Image" onPress={takeImageHandler} />
&lt;/View>
);


per creare un bottone custom puoi usare:

import {Pressable, Text} from ‘react-native’;
import {Ionicons} from ‘@expo/vector-icons’;

function CustomButton({onPress, icon, children}){
return &lt;Pressable onPress={onPress}> 
		&lt;Ionicons name={icon}/>
		&lt;Text>{children}&lt;/Text>
	&lt;/Pressable>
}

export default CustomButton;

Considera che questa struttura ti permette di utilizzare il bottone come vuoi, ad esempio per un bottone per la mappa, la cam o anche per la posizione.
per prendere la posizione dell’utente in tempo reale devi usare: getCurrentPositionAsync da expo-location, puoi procedere a creare questa funzione con questo componente:
const [locationPermissionInformation, requestPermission
=useForegroundPermissions()

async function verifyPermissions(){
	if (locationPermissionInformation.status === PermissionStatus. UNDETERMINED) {
const permissionResponse = await requestPermission();

return permissionResponse.granted;

}

if (locationPermissionInformation.status === PermissionStatus.DENIED) {
Alert.alert(
'Insufficient Permissions!',
'You need to grant location permissions to use this app.'
);
return false;
};

return true;

}

async function getLocationHandler(){
	const hasPermission = await verifyPermissions()
	if(!hasPermission){
		return;
	}
	const location = await getCurrentPositionAsync();
	console.log(location)
}

Puoi avere anche una preview di una mappa con ad esempio fatta con googlemaps api , come sempre superato x usi devi pagare, probabilmente esistono altre librerie.
e puoi integrare una preview o una mappa in generale con il “recat-native-maps”
Considera che react, quando stai vedendo il corso, react non supporta più “react-native-maps ” puoi bypassare compilandola. (ma sono sicuro che ci sono delle alternative)
creazione compente mappa:
import MapView, {Marker} from ‘react-native-maps’;

function Map(){
	const region = {
		latitude: 37.78,
		longitude: -122.43,
		latitudeDelta: 0.0922,
		longitudeDelta: 0.0421
	};
	return &lt;MapView initialRegion={region}>&lt;/MapView>
}

export default Map;

una volta che hai impostato la picked position sulla mappa puoi convertire in un indirizzo leggibile  sempre tramite le api di google (ma credo che ci siano altre librerie)
In un'app React Native, non si tratta di scegliere uno o l'altro, perché SQLite e gli stati (useState, Redux, Zustand) risolvono problemi diversi e lavorano insieme. La differenza principale sta nella persistenza e nella gestione di grandi volumi di dati.
Ecco i motivi principali per cui dovresti usare SQLite (o un database locale) invece di affidarti solo agli stati in memoria:
1. Persistenza dei dati
- Stati di React Native: Vivono esclusivamente nella memoria RAM. Se l'utente chiude l'app, riavvia il telefono o il sistema operativo termina l'app in background per liberare risorse, tutti i dati nello stato vengono persi.
- SQLite: Scrive i dati direttamente sulla memoria fisica (disco) dello smartphone. I dati rimangono salvati anche a dispositivo spento e sono subito disponibili alla riapertura dell'app.
2. Uso della memoria RAM e prestazioni
Stati: Caricare migliaia di record (es. una cronologia di chat, un catalogo prodotti o migliaia di transazioni) in uno stato in memoria può rallentare l'app, causare lag nell'interfaccia e portare a crash per esaurimento della RAM (Out of Memory).
SQLite: Permette di tenere i dati su disco e caricare in memoria solo la piccola porzione necessaria in quel momento (es. i primi 20 risultati di una lista), mantenendo l'app veloce e leggera.
3. Query complesse e relazioni
Stati: Filtrare, ordinare o incrociare dati complessi richiede di scrivere logica JavaScript (come .filter(), .map(), .reduce()) sul thread JS, che può bloccare le animazioni e l'interattività se i dati sono tanti.
SQLite: È un vero database relazionale. Sfrutta indici e il linguaggio SQL per eseguire ricerche, filtri, ordinamenti e JOIN tra tabelle diverse in pochi millisecondi, senza appesantire il thread principale di React Native.
4. Funzionamento Offline-First
Stati: Se l'app dipende da chiamate API per riempire lo stato, senza connessione internet l'utente vede una schermata vuota o un errore.
SQLite: Permette di salvare in locale le azioni dell'utente (es. creazione di note, compilazione di moduli) anche senza rete. Appena torna la connessione, l'app può sincronizzare i dati con il server in background
Database locale con expo-sqlite
Installa con npx expo install expo-sqlite. Attendi init() all’avvio prima di interrogare il database. getFirstAsync restituisce null se l’ID è assente.

```js
import { openDatabaseAsync } from 'expo-sqlite';

const database = openDatabaseAsync('places.db');

export async function init() {
  const db = await database;
  await db.execAsync(`CREATE TABLE IF NOT EXISTS places (
    id INTEGER PRIMARY KEY, title TEXT NOT NULL, imageUri TEXT NOT NULL,
    address TEXT NOT NULL, lat REAL NOT NULL, lng REAL NOT NULL
  )`);
}

export async function insertPlace({ title, imageUri, address, lat, lng }) {
  const db = await database;
  const result = await db.runAsync(
    'INSERT INTO places (title, imageUri, address, lat, lng) VALUES (?, ?, ?, ?, ?)',
    title, imageUri, address, lat, lng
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

<a id="scheda-28"></a>

## 28. Sviluppare senza Expo

Con il progetto nativo gestito direttamente, prepara Android Studio e l’SDK Android oppure Xcode su macOS per iOS. Metro e Fast Refresh funzionano anche con Expo. Dopo aver aggiunto o modificato codice nativo, ricompila il client.

	

![Sviluppare senza Expo — figura 12](media/image5.png)




![Sviluppare senza Expo — figura 13](media/image20.png)


una cosa importante quando avvi il progetto senza expo l’app si aggiorna senza che fermi l’app ogni volta poiché è in locale.

<a id="scheda-29"></a>

## 29. Pubblicare l’app

Prima del rilascio controlla android.package, ios.bundleIdentifier, version e i numeri di build. Configura i profili con eas build:configure. Esegui eas build --platform all per compilare entrambe le piattaforme. La build firmata e l’invio agli store sono due operazioni distinte. Prova prima una build interna.
[Documentazione ufficiale](<https://docs.expo.dev/build/setup/>)

limiti dell’operare senza e con expo


![Pubblicare l’app — figura 14](media/image4.png)


configurazioni chiave 


![Pubblicare l’app — figura 15](media/image2.png)


Ricorda di aggiornare la versione dell’app che rilasci 
Un’altra piccola hit può essere che le info dell’app sono scritte nell’app.json, ad esempio non puoi cambiare l’allocazione degli icon ma puoi anche semplicemente sostituire quelli presenti nella cartella assets.
EAS (Expo Application Services) è l'insieme di servizi cloud di Expo che serve a compilare, distribuire, aggiornare e monitorare app realizzate con Expo e React Native .
considera che quando devi fare la build con l’eas per i due os puoi scegliere una piattaforma per volta:


![Pubblicare l’app — figura 16](media/image11.png)




Apple richiede la firma digitale di ogni app iOS per verificare l'identità dello sviluppatore e garantire che il codice non sia stato manomesso prima di poterlo installare o pubblicare.


![Pubblicare l’app — figura 17](media/image10.png)



![Pubblicare l’app — figura 18](media/image8.png)


considera che se non vuoi deployare un app con expo lo puoi fare ma ti conviene andare sulla documentazione ufficiale che ti spiegano.

<a id="scheda-30"></a>

## 30. Notifiche locali e push

Una notifica locale viene programmata dall’app. Per una push remota il backend invia il messaggio al servizio push usando il token del dispositivo. Configura il plugin expo-notifications nell’app config, ricompila il client e chiedi il permesso a runtime. Su Android crea il canale prima di richiedere il token. Con Expo Push Service passa il projectId a getExpoPushTokenAsync. Rimuovi i listener quando la schermata viene smontata.
[Documentazione ufficiale](<https://docs.expo.dev/push-notifications/push-notifications-setup/>)

quello che vedremo principalmente è:
1. lavorare sulle notifiche locali 
2. capire l’inoltro delle notifche


![Notifiche locali e push — figura 19](media/image13.png)


puoi usare la parte di notification di expo che si può simulare su dispositivi veri o lanciarlo in locale:


![Notifiche locali e push — figura 20](media/image7.png)


per configurarlo configura il plugin nell’app config e richiedi i permessi a runtime 


![Notifiche locali e push — figura 21](media/image18.png)


considera che puoi personalizzare colore e icona solo su android mentre il sound è un pò per tutti


![Notifiche locali e push — figura 22](media/image23.png)


esempio: 


![Notifiche locali e push — figura 23](media/image6.png)




![Notifiche locali e push — figura 24](media/image15.png)



paggina di esempi [https://docs.expo.dev/versions/latest/sdk/notifications/#notificationcontentinput](<https://docs.expo.dev/versions/latest/sdk/notifications/#notificationcontentinput>)

paggina di lista di trigger [https://docs.expo.dev/versions/latest/sdk/notifications/#notificationtriggerinput](<https://docs.expo.dev/versions/latest/sdk/notifications/#notificationtriggerinput>) 

link per il codice completo [https://docs.expo.dev/push-notifications/push-notifications-setup/](<https://docs.expo.dev/push-notifications/push-notifications-setup/>)

per la ricezione delle notifiche devi usare l’addNotificationReceivedListener magari in un useEffect collegato ad un valore o standard
 per interagire con le risposte che arrivano devi usare addNotificationResponseReceivedListener 

comprensione del processo di notifiche:


![Notifiche locali e push — figura 25](media/image16.png)




per l'inoltro dei messaggi dovresti usare getExpoPushTokenAsync.
