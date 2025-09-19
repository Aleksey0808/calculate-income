import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const FinanceContext = createContext();

const FinanceProvider = ({ children }) => {
  const [financialData, setFinancialData] = useState([]); 
  const [notes, setNotes] = useState([]); 
  const [wishes, setWishes] = useState([]); 
  const [userProfile, setUserProfile] = useState({
    name: '',
    age: null,
    job: '',
    salary: null,
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const storedFinancialData = await AsyncStorage.getItem('financialData');
        const storedWishes = await AsyncStorage.getItem('wishes');
        const storedProfile = await AsyncStorage.getItem('userProfile');
        const storedNotes = await AsyncStorage.getItem('notes');

        if (storedFinancialData) setFinancialData(JSON.parse(storedFinancialData));
        if (storedWishes) setWishes(JSON.parse(storedWishes));
        if (storedProfile) setUserProfile(JSON.parse(storedProfile));
        if (storedNotes) setNotes(JSON.parse(storedNotes));
      } catch (error) {
        console.error('Error loading data from AsyncStorage:', error);
      }
    };

    loadData();
  }, []);

  const saveFinancialRecord = async (record) => {
    try {
      const updatedData = [...financialData, { ...record, id: Date.now() }]; // Убираем перезапись даты
      setFinancialData(updatedData);
      await AsyncStorage.setItem('financialData', JSON.stringify(updatedData));
    } catch (error) {
      console.error('Error saving financial record to AsyncStorage:', error);
    }
  };
  

  const updateFinancialRecord = async (recordId, updatedRecord) => {
    try {
      const updatedData = financialData.map((record) =>
        record.id === recordId ? { ...record, ...updatedRecord } : record
      );
      setFinancialData(updatedData);
      await AsyncStorage.setItem('financialData', JSON.stringify(updatedData));
    } catch (error) {
      console.error('Error updating financial record:', error);
    }
  };

  const deleteFinancialRecord = async (recordId) => {
    try {
      const updatedData = financialData.filter((record) => record.id !== recordId);
      setFinancialData(updatedData);
      await AsyncStorage.setItem('financialData', JSON.stringify(updatedData));
    } catch (error) {
      console.error('Error deleting financial record:', error);
    }
  };

  const updateUserProfile = async (newProfile) => {
    try {
      const updatedProfile = { ...userProfile, ...newProfile };
      setUserProfile(updatedProfile);
      await AsyncStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    } catch (error) {
      console.error('Error updating user profile:', error);
    }
  };

  const addWish = async (wish) => {
    try {
      const newWish = { ...wish, id: Date.now() };
      const updatedWishes = [...wishes, newWish];
      setWishes(updatedWishes);
      await AsyncStorage.setItem('wishes', JSON.stringify(updatedWishes));
    } catch (error) {
      console.error('Error adding wish to AsyncStorage:', error);
    }
  };

  const deleteWish = async (wishId) => {
    try {
      const updatedWishes = wishes.filter((wish) => wish.id !== wishId);
      setWishes(updatedWishes);
      await AsyncStorage.setItem('wishes', JSON.stringify(updatedWishes));
    } catch (error) {
      console.error('Error deleting wish:', error);
    }
  };

  const editWish = async (wishId, updatedWish) => {
    try {
      const updatedWishes = wishes.map((wish) =>
        wish.id === wishId ? { ...wish, ...updatedWish } : wish
      );
      setWishes(updatedWishes);
      await AsyncStorage.setItem('wishes', JSON.stringify(updatedWishes));
    } catch (error) {
      console.error('Error editing wish:', error);
    }
  };

  const addNotes = async (note) => {
    try {
      const newNote = { ...note, id: Date.now() };
      const updatedNotes = [...notes, newNote];
      setNotes(updatedNotes);
      await AsyncStorage.setItem('notes', JSON.stringify(updatedNotes));
    } catch (error) {
      console.error('Error adding notes to AsyncStorage:', error);
    }
  };

  const deleteNotes = async (noteId) => {
    try {
      const updatedNotes = wishes.filter((note) => note.id !== noteId);
      setNotes(updatedNotes);
      await AsyncStorage.setItem('notes', JSON.stringify(updatedNotes));
    } catch (error) {
      console.error('Error deleting wish:', error);
    }
  };

  const editNotes = async (noteId, updatedNote) => {
    try {
      const updatedNotes = notes.map((note) =>
        note.id === noteId ? { ...note, ...updatedNote } : note
      );
      setNotes(updatedNotes);
      await AsyncStorage.setItem('notes', JSON.stringify(updatedNotes));
    } catch (error) {
      console.error('Error editing note:', error);
    }
  };
  


  return (
    <FinanceContext.Provider
      value={{
        financialData,
        saveFinancialRecord,
        updateFinancialRecord,
        deleteFinancialRecord,
        userProfile,
        updateUserProfile,
        wishes,
        addWish,
        deleteWish,
        editWish,
        addNotes,
        deleteNotes,
        editNotes,
        notes
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export default FinanceProvider;