import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
  SafeAreaView,
  Modal
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import { FinanceContext } from '../context/FinanceProvider';

const NotesScreen = () => {
  const { notes, addNotes, deleteNotes, editNotes } = useContext(FinanceContext);
  const [noteContent, setNoteContent] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [updatedText, setUpdatedText] = useState('');

  const addNewNote = () => {
    if (!noteContent.trim()) {
      Alert.alert('Invalid Input', 'Note cannot be empty.');
      return;
    }

    const newNote = {
      id: Date.now().toString(),
      text: noteContent.trim(),
    };
    addNotes(newNote);
    setNoteContent('');
  };

  const initiateEditNote = (note) => {
    setSelectedNote(note);
    setUpdatedText(note.text);
    setIsModalVisible(true);
  };

  const confirmEditNote = () => {
    if (!updatedText.trim()) {
      Alert.alert('Invalid Input', 'Note cannot be empty.');
      return;
    }

    editNotes(selectedNote.id, { text: updatedText.trim() });
    setIsModalVisible(false);
    setSelectedNote(null);
    setUpdatedText('');
  };

  const displayNote = ({ item }) => (
    <View style={styles.noteContainer}>
      <Text style={styles.noteText}>{item.text}</Text>
      <View style={styles.noteActions}>
        <TouchableOpacity onPress={() => initiateEditNote(item)}>
          <Icon name="pencil" size={24} color="#53e976" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => deleteNotes(item.id)}>
          <Icon name="delete" size={24} color="#f02537" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <LinearGradient 
    colors={["#0163be", "#1e8cf3", "#79afe1"]}
    style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.container}>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Write your note..."
              placeholderTextColor="#a9a9a9"
              value={noteContent}
              onChangeText={setNoteContent}
            />
            <TouchableOpacity style={styles.addButton} onPress={addNewNote}>
              <Icon name="plus" size={24} color="#ffffff" />
            </TouchableOpacity>
          </View>

          <FlatList
            data={notes}
            keyExtractor={(item) => item.id}
            renderItem={displayNote}
            contentContainerStyle={styles.notesList}
            ListEmptyComponent={<Text style={styles.emptyText}>No notes yet. Add one!</Text>}
          />
        </View>

        <Modal
          visible={isModalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setIsModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Edit Note</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="Edit your note..."
                placeholderTextColor="#a9a9a9"
                value={updatedText}
                onChangeText={setUpdatedText}
              />
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.modalButtonCancel}
                  onPress={() => setIsModalVisible(false)}
                >
                  <Text style={styles.modalButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalButtonSave} onPress={confirmEditNote}>
                  <Text style={styles.modalButtonText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#0e539a',
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#000000',
  },
  addButton: {
    backgroundColor: '#26a744',
    borderRadius: 20,
    padding: 10,
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notesList: {
    flexGrow: 1,
  },
  noteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2258ed',
    borderRadius: 20,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#0e539a',
  },
  noteText: {
    fontSize: 16,
    color: '#fff',
    flex: 1,
  },
  noteActions: {
    flexDirection: 'row',
    gap: 15,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#a9a9a9',
    marginTop: 50,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    width: '80%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#000000',
  },
  modalInput: {
    height: 50,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 10,
    fontSize: 16,
    color: '#000000',
    borderWidth: 1,
    borderColor: '#0e539a',
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButtonCancel: {
    backgroundColor: '#B22222',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  modalButtonSave: {
    backgroundColor: '#228B22',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
  },
  modalButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default NotesScreen;
