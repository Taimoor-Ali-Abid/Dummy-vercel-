import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {
  console.log('HomeScreen rendering...');
  
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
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

      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Promotional Banner */}
        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>SIGNUP BONUS</Text>
            <Text style={styles.bannerSubtitle}>IS ACTIVE FOR A LIMITED TIME</Text>
            <View style={styles.bannerIllustration}>
              <Text style={styles.bannerEmoji}>🎰💰</Text>
            </View>
          </View>
        </View>

        {/* Game Categories */}
        <View style={styles.categoriesContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
            <TouchableOpacity style={styles.categoryTab}>
              <Text style={styles.categoryIcon}>🎮</Text>
              <Text style={styles.categoryText}>Vblink</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.categoryTab, styles.categoryTabActive]}>
              <Text style={styles.categoryIcon}>🐉</Text>
              <Text style={styles.categoryText}>Blue Dragon</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryTab}>
              <Text style={styles.categoryIcon}>🎯</Text>
              <Text style={styles.categoryText}>Egame</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryTab}>
              <Text style={styles.categoryIcon}>🎲</Text>
              <Text style={styles.categoryText}>More</Text>
            </TouchableOpacity>
          </ScrollView>
          <TouchableOpacity style={styles.addGamesButton}>
            <Text style={styles.addGamesIcon}>+</Text>
            <Text style={styles.addGamesText}>Add Games</Text>
          </TouchableOpacity>
        </View>

        {/* Featured Game Section */}
        <View style={styles.gameSection}>
          <View style={styles.gameHeader}>
            <View style={styles.gameIcon}>
              <Text style={styles.gameIconText}>🐉</Text>
            </View>
            <View style={styles.gameInfo}>
              <Text style={styles.gameTitle}>Blue Dragon</Text>
              <View style={styles.gameBalanceRow}>
                <Text style={styles.gameBalance}>Balance: $0</Text>
                <TouchableOpacity>
                  <Text style={styles.refreshIcon}>🔄</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.accountInfo}>
                <View style={styles.accountRow}>
                  <Text style={styles.accountIcon}>👤</Text>
                  <Text style={styles.accountText}>012260004..</Text>
                  <TouchableOpacity>
                    <Text style={styles.copyIcon}>📋</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.accountRow}>
                  <Text style={styles.accountIcon}>🔒</Text>
                  <Text style={styles.accountText}>Bd_Taim61</Text>
                  <TouchableOpacity>
                    <Text style={styles.copyIcon}>📋</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            <View style={styles.gameActions}>
              <TouchableOpacity style={[styles.actionButton, styles.addCreditButton]}>
                <Text style={styles.actionIcon}>💳</Text>
                <Text style={styles.actionText}>Add credit</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.redeemButton]}>
                <Text style={styles.actionIcon}>🎁</Text>
                <Text style={styles.actionText}>Redeem credits</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.downloadButton]}>
                <Text style={styles.actionIcon}>⬇️</Text>
                <Text style={styles.actionText}>Download APK</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.resetButton]}>
                <Text style={styles.actionIcon}>🔄</Text>
                <Text style={styles.actionText}>Reset password</Text>
              </TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity style={styles.playButton}>
            <Text style={styles.playIcon}>🎮</Text>
            <Text style={styles.playText}>Play Now</Text>
          </TouchableOpacity>
        </View>

        {/* Chat Button */}
        <TouchableOpacity style={styles.chatButton}>
          <Text style={styles.chatIcon}>💬⚡</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a0a2e',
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
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  banner: {
    margin: 16,
    borderRadius: 12,
    backgroundColor: '#2d1b4e',
    overflow: 'hidden',
    minHeight: 200,
  },
  bannerContent: {
    padding: 20,
    alignItems: 'center',
  },
  bannerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 8,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 20,
  },
  bannerIllustration: {
    marginTop: 10,
  },
  bannerEmoji: {
    fontSize: 60,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  categoriesScroll: {
    marginBottom: 12,
  },
  categoryTab: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginRight: 12,
    alignItems: 'center',
    minWidth: 100,
  },
  categoryTabActive: {
    backgroundColor: '#e91e63',
  },
  categoryIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  categoryText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '600',
  },
  addGamesButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e91e63',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  addGamesIcon: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  addGamesText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  gameSection: {
    margin: 16,
    backgroundColor: '#2d1b4e',
    borderRadius: 12,
    padding: 16,
  },
  gameHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  gameIcon: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#ffd700',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  gameIconText: {
    fontSize: 32,
  },
  gameInfo: {
    flex: 1,
  },
  gameTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  gameBalanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  gameBalance: {
    color: '#fff',
    fontSize: 14,
  },
  refreshIcon: {
    fontSize: 16,
  },
  accountInfo: {
    marginTop: 8,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  accountIcon: {
    fontSize: 14,
  },
  accountText: {
    color: '#fff',
    fontSize: 12,
    flex: 1,
  },
  copyIcon: {
    fontSize: 14,
  },
  gameActions: {
    alignItems: 'flex-end',
    gap: 8,
  },
  actionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
    minWidth: 100,
  },
  addCreditButton: {
    backgroundColor: '#2196f3',
  },
  redeemButton: {
    backgroundColor: '#ff9800',
  },
  downloadButton: {
    backgroundColor: '#555',
  },
  resetButton: {
    backgroundColor: '#555',
  },
  actionIcon: {
    fontSize: 16,
    marginBottom: 2,
  },
  actionText: {
    color: '#fff',
    fontSize: 10,
    textAlign: 'center',
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e91e63',
    paddingVertical: 16,
    borderRadius: 8,
    gap: 8,
  },
  playIcon: {
    fontSize: 20,
  },
  playText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  chatButton: {
    position: 'absolute',
    right: 16,
    bottom: 100,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#8b2fc9',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  chatIcon: {
    fontSize: 24,
  },
});

export default HomeScreen;



