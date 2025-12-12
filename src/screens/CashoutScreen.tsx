import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CashoutScreen = () => {
  const quickAmounts = [50, 100, 150, 200, 250];

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <StatusBar barStyle="light-content" backgroundColor="#1a0a2e" translucent={false} />
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <View>
            <Text style={styles.userName}>Taimoor</Text>
            <Text style={styles.balance}>Balance: $0</Text>
          </View>
        </View>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.soundButton}>
            <Text style={styles.buttonIcon}>🔊</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.exitButton}>
            <Text style={styles.buttonIcon}>→</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Redeem Balance Banner */}
        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerIcon}>💰</Text>
            <Text style={styles.bannerTitle}>Redeem Balance</Text>
            <TouchableOpacity style={styles.instantButton}>
              <Text style={styles.instantIcon}>⚡</Text>
              <Text style={styles.instantText}>Instant Cash • No Waiting</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Available Balance Section */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <View>
              <Text style={styles.balanceLabel}>Available Balance</Text>
              <View style={styles.liveIndicator}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>
            </View>
            <View style={styles.activeBadge}>
              <View style={styles.activeDot} />
              <Text style={styles.activeText}>ACTIVE</Text>
            </View>
          </View>
          <Text style={styles.balanceAmount}>$0</Text>
          <View style={styles.warningBox}>
            <Text style={styles.warningIcon}>⚠️</Text>
            <Text style={styles.warningText}>
              Your balance is zero. Please deposit funds to cash out.
            </Text>
          </View>
        </View>

        {/* Quick Select Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>⚡</Text>
            <Text style={styles.sectionTitle}>Quick Select</Text>
          </View>
          <View style={styles.quickSelectGrid}>
            {quickAmounts.map((amount, index) => (
              <TouchableOpacity key={index} style={styles.amountButton}>
                <Text style={styles.amountText}>${amount}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Custom Amount Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>💰</Text>
            <Text style={styles.sectionTitle}>Custom Amount</Text>
          </View>
          <View style={styles.customAmountContainer}>
            <View style={styles.inputContainer}>
              <Text style={styles.inputPrefix}>$</Text>
              <Text style={styles.inputPlaceholder}>Enter amount</Text>
            </View>
            <TouchableOpacity style={styles.submitButton}>
              <Text style={styles.submitText}>Cash Out</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a0a2e',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#8b2fc9',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4a90e2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
  },
  userName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  balance: {
    color: '#fff',
    fontSize: 12,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  soundButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#6a1b9a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exitButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#4caf50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonIcon: {
    color: '#fff',
    fontSize: 18,
  },
  scrollView: {
    flex: 1,
  },
  banner: {
    margin: 16,
    borderRadius: 12,
    backgroundColor: '#2d1b4e',
    overflow: 'hidden',
    minHeight: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerContent: {
    alignItems: 'center',
    padding: 20,
  },
  bannerIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  bannerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  instantButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4caf50',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  instantIcon: {
    fontSize: 18,
  },
  instantText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  balanceCard: {
    margin: 16,
    marginTop: 0,
    backgroundColor: '#8b2fc9',
    borderRadius: 12,
    padding: 20,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  balanceLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4caf50',
  },
  liveText: {
    color: '#4caf50',
    fontSize: 12,
    fontWeight: '600',
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e91e63',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fff',
  },
  activeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  balanceAmount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ff9800',
    marginBottom: 16,
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e91e63',
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  warningIcon: {
    fontSize: 20,
  },
  warningText: {
    color: '#fff',
    fontSize: 12,
    flex: 1,
  },
  section: {
    margin: 16,
    marginTop: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  sectionIcon: {
    fontSize: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  quickSelectGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  amountButton: {
    flex: 1,
    minWidth: '30%',
    backgroundColor: '#8b2fc9',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  amountText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  customAmountContainer: {
    gap: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2d1b4e',
    borderRadius: 8,
    padding: 16,
    gap: 8,
  },
  inputPrefix: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  inputPlaceholder: {
    color: '#999',
    fontSize: 16,
  },
  submitButton: {
    backgroundColor: '#e91e63',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CashoutScreen;



