import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, SafeAreaView, Linking } from 'react-native';
import { FinanceContext } from '../context/FinanceProvider';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import TransactionModal from '../components/TransactionModal';

const HomeScreen = ({ navigation }) => {
  const { financialData, deleteFinancialRecord, saveFinancialRecord } = useContext(FinanceContext);
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [modalVisible, setModalVisible] = useState(false); 
  const [transactionType, setTransactionType] = useState(null); 

  const handlePrivacyPolicy = () => {
    Linking.openURL('https://respfit.top/countincome-policy');
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const totalIncomes = financialData
    .filter((record) => record.type === 'income')
    .reduce((sum, record) => sum + record.amount, 0);

  const totalExpenses = financialData
    .filter((record) => record.type === 'expense')
    .reduce((sum, record) => sum + record.amount, 0);

  const openTransactionModal = (type) => {
    setTransactionType(type);
    setModalVisible(true);
  };

  return (
    <LinearGradient
      colors={["#0163be", "#1e8cf3", "#79afe1"]}
      style={{flex: 1}}
    >
      <SafeAreaView style={{flex: 1}}>
        <View style={styles.container}>
          <View style={styles.dateTimeContainer}>
            <View style={styles.dateTimeWrapper}>
              <TouchableOpacity style={styles.privacyButton} onPress={handlePrivacyPolicy}>
                <Text style={styles.privacyText}>Privacy Policy</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.balanceContainer}>
            <Text style={styles.balanceTitle}>Total Balance</Text>
            <View style={styles.balanceRow}>
              <Icon name="wallet-outline" size={28} color="#fff" />
              <Text style={styles.balanceAmount}>${totalIncomes - totalExpenses}</Text>
            </View>
          </View>

          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={styles.incomeButton}
              onPress={() => openTransactionModal('income')}
            >
              <Icon name="cash-plus" size={35} color="#000" />
              <Text style={[styles.buttonText, {color: '#000'}]}>Income</Text>
              <Text style={[styles.amountText, {color: '#000'}]}>+${totalIncomes}</Text> 
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.expenseButton}
              onPress={() => openTransactionModal('expense')}
            >
              <Icon name="cash-minus" size={35} color="#fff" />
              <Text style={styles.buttonText}>Expense</Text>
              <Text style={styles.amountText}>-${totalExpenses}</Text>
            </TouchableOpacity>
          </View>

          {financialData.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No transactions available.</Text>
            </View>
          ) : (
            <FlatList
              data={financialData}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <View
                  style={[
                    styles.transactionItem,
                    {
                      backgroundColor: item.type === 'income' ? '#1b7dbb' : '#1c48bf',
                    },
                  ]}
                >
                  <View style={styles.transactionInfo}>
                    <Icon
                      name={item.type === 'income' ? 'trending-up' : 'trending-down'}
                      size={22}
                      color={item.type === 'income' ? '#000' : '#fff'}
                      style={styles.transactionIcon}
                    />
                    <View style={{marginLeft: 10,}}>
                      <Text style={[styles.transactionDescription, {color: item.type === 'income' ? '#000' : '#fff' }]}>{item.description}</Text>
                      <Text style={[styles.category, {color: item.type === 'income' ? '#000' : '#fff' }]}>{item.category}</Text>
                      <Text style={[styles.transactionDate, {color: item.type === 'income' ? '#000' : '#fff' }]}>
                        {new Date(item.date).toLocaleDateString()}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.transactionDetails}>
                    <Text style={[styles.transactionAmount, {color: item.type === 'income' ? '#000' : '#fff' }]}>
                      {item.type === 'income' ? '+' : '-'}${item.amount}
                    </Text>
                    <TouchableOpacity
                      onPress={() => deleteFinancialRecord(item.id)}
                      style={styles.deleteButton}
                    >
                      <Icon 
                        name="delete" 
                        size={22} 
                        color={item.type === 'income' ? '#000' : '#fff'}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            />
          )}
        </View>

        <TransactionModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          type={transactionType}
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  dateTimeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  privacyButton: {
    padding: 8,
    backgroundColor: '#1E3A8A',
    borderRadius: 8,
  },
  privacyText: {
    fontSize: 14,
    color: '#FFF',
    fontWeight: 'bold',
  },
  balanceContainer: {
    backgroundColor: '#1E40AF',
    padding: 24,
    borderRadius: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    elevation: 6,
  },
  balanceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E0F2FE',
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  balanceAmount: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    marginLeft: 8,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
  },
  incomeButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    elevation: 4,
  },
  expenseButton: {
    backgroundColor: '#1c48bf',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    elevation: 4,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 4,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 10,
    backgroundColor: '#60A5FA',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    elevation: 3,
  },
  transactionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionDescription: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: 'bold',
  },
  category: {
    fontSize: 14,
    color: '#FFF',
    fontWeight: 'bold',
  },
  transactionDate: {
    fontSize: 12,
    color: '#E0F2FE',
  },
  transactionDetails: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 70,
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  deleteButton: {
    padding: 6,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});



export default HomeScreen;
