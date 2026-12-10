import { useEffect, useState } from 'react';
import { Button, FlatList, Text, TextInput } from 'react-native';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

async function initialize(db) {
  await db.execAsync('CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, title TEXT NOT NULL)');
}

function Notes() {
  const db = useSQLiteContext();
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const selectNotes = 'SELECT id, title FROM notes ORDER BY id DESC';

  useEffect(() => {
    let active = true;
    db.getAllAsync(selectNotes)
      .then(rows => { if (active) setNotes(rows); })
      .catch(() => { if (active) setError('Could not load notes. Reopen the app to retry.'); })
      .finally(() => { if (active) setBusy(false); });
    return () => { active = false; };
  }, [db]);

  async function save() {
    const value = title.trim();
    if (busy || !value) return;
    setBusy(true);
    setError('');
    try {
      const row = await db.runAsync('INSERT INTO notes (title) VALUES (?)', value);
      setNotes(previous => [{ id: row.lastInsertRowId, title: value }, ...previous]);
      setTitle('');
    } catch {
      setError('Could not save your note. Try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, paddingHorizontal: 16 }}>
      <TextInput accessibilityLabel="Note title" placeholder="Note title"
        value={title} editable={!busy} onChangeText={setTitle} style={{ padding: 12 }} />
      <Button title="Save note" onPress={save} disabled={busy || !title.trim()} />
      {error ? <Text accessibilityRole="alert">{error}</Text> : null}
      <FlatList data={notes} keyExtractor={note => String(note.id)}
        renderItem={({ item }) => <Text style={{ paddingVertical: 10 }}>{item.title}</Text>} />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SQLiteProvider databaseName="learning-notes.db" onInit={initialize}>
        <Notes />
      </SQLiteProvider>
    </SafeAreaProvider>
  );
}
