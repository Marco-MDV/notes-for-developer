import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const books = [
  { id: '42', title: 'The Baron in the Trees' },
  { id: '51', title: 'Invisible Cities' },
  { id: '67', title: 'The Cosmicomics' },
];

export default function App() {
  const [query, setQuery] = useState('');
  const [finished, setFinished] = useState([]);
  const visible = books.filter(book =>
    book.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  function toggle(id) {
    setFinished(previous => previous.includes(id)
      ? previous.filter(bookId => bookId !== id)
      : [...previous, id]);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <TextInput value={query} onChangeText={setQuery} placeholder="Search books"
          accessibilityLabel="Search books" style={styles.input} />
        <FlatList data={visible} extraData={finished} keyExtractor={book => book.id}
          ListEmptyComponent={<Text>No books match your search.</Text>}
          renderItem={({ item }) => (
            <Pressable onPress={() => toggle(item.id)} accessibilityRole="checkbox"
              accessibilityState={{ checked: finished.includes(item.id) }} style={styles.row}>
              <Text>{item.title}</Text>
              <Text>{finished.includes(item.id) ? 'Finished' : 'To read'}</Text>
            </Pressable>
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 16 },
  input: { borderWidth: 1, borderRadius: 6, padding: 12, marginVertical: 8 },
  row: { paddingVertical: 14, gap: 4, borderBottomWidth: StyleSheet.hairlineWidth },
});
