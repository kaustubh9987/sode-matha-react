import React, { useState } from 'react';
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../constants/colors';

// Image imports - using the full background with temple frame
const loginBgFull = require('../../assets/login_bg_full.png');

type TransactionMode = 'login' | 'register';
type UserType = 'user' | 'admin';

export default function LoginScreen() {
  const navigation = useNavigation();
  const [transactionMode, setTransactionMode] = useState<TransactionMode>('login');
  const [userType, setUserType] = useState<UserType>('user');
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');

  const isLoginMode = transactionMode === 'login';
  const isRegisterMode = transactionMode === 'register';

  const handleSendOTP = () => {
    // TODO: Add OTP sending logic here
    // For now, navigate to Main after clicking Send OTP
    (navigation as any).replace('Main');
  };

  const handleGoogleLogin = () => {
    // TODO: Add Google login logic here
    // For now, navigate to Main after clicking Continue with Google
    (navigation as any).replace('Main');
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={loginBgFull}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      >
        <View style={styles.pageContent}>
          {/* Register | Login Toggle - Outside the card, below header */}
          <View style={styles.topToggleContainer}>
            <Pressable
              style={[
                styles.toggleButton,
                styles.toggleLeft,
                isRegisterMode && styles.toggleButtonActive,
              ]}
              onPress={() => setTransactionMode('register')}
            >
              <Text
                style={[
                  styles.toggleText,
                  isRegisterMode && styles.toggleTextActive,
                ]}
              >
                Register
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.toggleButton,
                styles.toggleRight,
                isLoginMode && styles.toggleButtonActive,
              ]}
              onPress={() => setTransactionMode('login')}
            >
              <Text
                style={[
                  styles.toggleText,
                  isLoginMode && styles.toggleTextActive,
                ]}
              >
                Login
              </Text>
            </Pressable>
          </View>

          {/* Main Detail Card Frame - Starts below Register/Login, extends to below Send OTP */}
          <View style={styles.cardContainer}>
            <View style={styles.cardFrame}>
              {/* Decorative corner elements */}
              <View style={styles.cornerTopLeft} />
              <View style={styles.cornerTopRight} />
              <View style={styles.cornerBottomLeft} />
              <View style={styles.cornerBottomRight} />
              
              {/* Inner decorative border */}
              <View style={styles.innerBorder} />
              
              <View style={styles.cardContent}>
                {/* User | Admin Toggle - Inside the card */}
                <View style={styles.toggleContainer}>
                  <Pressable
                    style={[
                      styles.toggleButton,
                      styles.toggleLeft,
                      userType === 'user' && styles.toggleButtonActive,
                    ]}
                    onPress={() => setUserType('user')}
                  >
                    <Text
                      style={[
                        styles.toggleText,
                        userType === 'user' && styles.toggleTextActive,
                      ]}
                    >
                      User
                    </Text>
                  </Pressable>
                  <Pressable
                    style={[
                      styles.toggleButton,
                      styles.toggleRight,
                      userType === 'admin' && styles.toggleButtonActive,
                    ]}
                    onPress={() => setUserType('admin')}
                  >
                    <Text
                      style={[
                        styles.toggleText,
                        userType === 'admin' && styles.toggleTextActive,
                      ]}
                    >
                      Admin
                    </Text>
                  </Pressable>
                </View>

                {/* Form Fields - All inside the card */}
                <View style={styles.formContainer}>
                  {/* Full Name - Only in Register Mode */}
                  {isRegisterMode && (
                    <View style={styles.inputContainer}>
                      <View style={styles.inputIconContainer}>
                        <Text style={styles.inputIcon}>👤</Text>
                      </View>
                      <TextInput
                        style={styles.inputField}
                        placeholder="Enter Your Name"
                        placeholderTextColor={Colors.textMuted + 'CC'}
                        value={fullName}
                        onChangeText={setFullName}
                        autoCapitalize="words"
                      />
                    </View>
                  )}

                  {/* Mobile Number */}
                  <View style={styles.mobileInputContainer}>
                    <View style={styles.countryCodeContainer}>
                      <Text style={styles.countryCode}>+91</Text>
                    </View>
                    <TextInput
                      style={styles.mobileInputField}
                      placeholder="Enter Mobile Number"
                      placeholderTextColor={Colors.textMuted + 'CC'}
                      value={mobileNumber}
                      onChangeText={setMobileNumber}
                      keyboardType="phone-pad"
                      maxLength={10}
                    />
                  </View>

                  {/* OR Separator */}
                  <View style={styles.separatorContainer}>
                    <View style={styles.separatorLine} />
                    <Text style={styles.separatorText}>OR</Text>
                    <View style={styles.separatorLine} />
                  </View>

                  {/* Continue with Google Button */}
                  <Pressable style={styles.googleButton} onPress={handleGoogleLogin}>
                    <View style={styles.googleIconContainer}>
                      <Text style={styles.googleIcon}>G</Text>
                    </View>
                    <Text style={styles.googleButtonText}>Continue with Google</Text>
                  </Pressable>

                  {/* Send OTP Button */}
                  <Pressable style={styles.otpButton} onPress={handleSendOTP}>
                    <Text style={styles.otpButtonText}>Send OTP</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>

        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ivoryBackground,
  },
  pageContent: {
    flex: 1,
    paddingBottom: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  topToggleContainer: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
    marginTop: 260,
    marginBottom: 10,
    backgroundColor: Colors.frameGold,
    borderRadius: 12,
    padding: 4,
    borderWidth: 2,
    borderColor: Colors.frameAccent + '99',
  },
  cardContainer: {
    flex: 1,
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  cardFrame: {
    flex: 1,
    minHeight: 0,
    width: '100%',
    padding: 16,
    backgroundColor: Colors.frameGold,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: Colors.frameAccent,
    position: 'relative',
    shadowColor: Colors.frameAccent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 10,
    overflow: 'visible',
  },
  innerBorder: {
    position: 'absolute',
    top: 6,
    left: 6,
    right: 6,
    bottom: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.frameAccent + '40',
    pointerEvents: 'none',
  },
  cornerTopLeft: {
    position: 'absolute',
    top: -3,
    left: -3,
    width: 48,
    height: 48,
    borderTopWidth: 5,
    borderLeftWidth: 5,
    borderTopColor: Colors.frameAccent,
    borderLeftColor: Colors.frameAccent,
    borderTopLeftRadius: 24,
    shadowColor: Colors.frameAccent,
    shadowOffset: { width: -2, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cornerTopRight: {
    position: 'absolute',
    top: -3,
    right: -3,
    width: 48,
    height: 48,
    borderTopWidth: 5,
    borderRightWidth: 5,
    borderTopColor: Colors.frameAccent,
    borderRightColor: Colors.frameAccent,
    borderTopRightRadius: 24,
    shadowColor: Colors.frameAccent,
    shadowOffset: { width: 2, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cornerBottomLeft: {
    position: 'absolute',
    bottom: -3,
    left: -3,
    width: 48,
    height: 48,
    borderBottomWidth: 5,
    borderLeftWidth: 5,
    borderBottomColor: Colors.frameAccent,
    borderLeftColor: Colors.frameAccent,
    borderBottomLeftRadius: 24,
    shadowColor: Colors.frameAccent,
    shadowOffset: { width: -2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cornerBottomRight: {
    position: 'absolute',
    bottom: -3,
    right: -3,
    width: 48,
    height: 48,
    borderBottomWidth: 5,
    borderRightWidth: 5,
    borderBottomColor: Colors.frameAccent,
    borderRightColor: Colors.frameAccent,
    borderBottomRightRadius: 24,
    shadowColor: Colors.frameAccent,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cardContent: {
    flex: 1,
    width: '100%',
    alignSelf: 'center',
  },
  toggleContainer: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 10,
    backgroundColor: Colors.parchment,
    borderRadius: 10,
    padding: 3,
    borderWidth: 1.5,
    borderColor: Colors.frameAccent + '80',
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 7,
  },
  toggleLeft: {
    marginRight: 4,
  },
  toggleRight: {
    marginLeft: 4,
  },
  toggleButtonActive: {
    backgroundColor: Colors.frameAccent,
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textDark,
  },
  toggleTextActive: {
    color: Colors.ivory,
    fontWeight: '700',
    fontSize: 13,
  },
  formContainer: {
    marginTop: 6,
    flex: 1,
    width: '100%',
    alignSelf: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: Colors.frameAccent,
    borderRadius: 10,
    backgroundColor: Colors.parchment,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  inputIconContainer: {
    marginRight: 10,
  },
  inputIcon: {
    fontSize: 18,
  },
  inputField: {
    flex: 1,
    fontSize: 14,
    color: Colors.textDark,
    paddingVertical: 10,
  },
  mobileInputContainer: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.frameAccent,
    overflow: 'hidden',
    backgroundColor: Colors.parchment,
  },
  countryCodeContainer: {
    backgroundColor: Colors.parchment,
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: Colors.frameAccent + '60',
  },
  countryCode: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textDark,
  },
  mobileInputField: {
    flex: 1,
    backgroundColor: Colors.parchment,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: Colors.textDark,
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 10,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.frameAccent + '60',
  },
  separatorText: {
    marginHorizontal: 12,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: Colors.parchment,
    borderWidth: 1.5,
    borderColor: Colors.frameAccent + '99',
    borderRadius: 10,
    paddingVertical: 10,
    marginBottom: 10,
  },
  googleIconContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    borderWidth: 1,
    borderColor: Colors.frameAccent + '40',
  },
  googleIcon: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4285F4',
  },
  googleButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textDark,
  },
  otpButton: {
    width: '100%',
    backgroundColor: Colors.frameAccent,
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0,
  },
  otpButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.ivory,
    letterSpacing: 0.3,
  },
});
