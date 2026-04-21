// import React, { useEffect, useRef, useState } from 'react';
// import {
//   SafeAreaView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   View,
//   TextInput,
//   Pressable,
//   KeyboardAvoidingView,
//   Platform,
//   Animated,
// } from 'react-native';
// import { LinearGradient } from 'expo-linear-gradient';

// export default function SignInScreen({ navigation }) {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   const slideAnim = useRef(new Animated.Value(140)).current;
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const glowPulse = useRef(new Animated.Value(0.94)).current;
//   const buttonGlow = useRef(new Animated.Value(0.84)).current;

//   useEffect(() => {
//     Animated.parallel([
//       Animated.timing(slideAnim, {
//         toValue: 0,
//         duration: 950,
//         useNativeDriver: true,
//       }),
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 1000,
//         useNativeDriver: true,
//       }),
//       Animated.loop(
//         Animated.sequence([
//           Animated.timing(glowPulse, {
//             toValue: 1.08,
//             duration: 1900,
//             useNativeDriver: true,
//           }),
//           Animated.timing(glowPulse, {
//             toValue: 0.94,
//             duration: 1900,
//             useNativeDriver: true,
//           }),
//         ])
//       ),
//       Animated.loop(
//         Animated.sequence([
//           Animated.timing(buttonGlow, {
//             toValue: 1,
//             duration: 1500,
//             useNativeDriver: true,
//           }),
//           Animated.timing(buttonGlow, {
//             toValue: 0.84,
//             duration: 1500,
//             useNativeDriver: true,
//           }),
//         ])
//       ),
//     ]).start();
//   }, [slideAnim, fadeAnim, glowPulse, buttonGlow]);

//   const handleLogin = () => {
//     if (!email.trim() || !password.trim()) return;

//     setLoading(true);

//     setTimeout(() => {
//       setLoading(false);
//       navigation.replace('Home', {
//         user: {
//           name: 'Bliss',
//           role: 'Admin',
//           email: email || 'Bliss123.com',
//           phone: '+91 9876543210',
//           location: 'Hyderabad, India',
//           company: 'Apps Marketplace',
//           department: 'Administration',
//           bio: 'Welcome back to your account.',
//           image: null,
//         },
//       });
//     }, 700);
//   };

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <StatusBar barStyle="light-content" backgroundColor="#09090C" />

//       <LinearGradient colors={['#09090C', '#110F12', '#1A1514']} style={styles.container}>
//         <View style={styles.background} />

//         <KeyboardAvoidingView
//           style={styles.keyboardWrap}
//           behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//         >
//           <Animated.View
//             style={[
//               styles.cardOuterWrap,
//               {
//                 opacity: fadeAnim,
//                 transform: [{ translateY: slideAnim }],
//               },
//             ]}
//           >
//             <Animated.View
//               style={[
//                 styles.cardGlowBack,
//                 {
//                   opacity: glowPulse.interpolate({
//                     inputRange: [0.94, 1.08],
//                     outputRange: [0.5, 0.9],
//                   }),
//                   transform: [{ scale: glowPulse }],
//                 },
//               ]}
//             />

//             <Animated.View
//               style={[
//                 styles.cardGlowSoft,
//                 {
//                   opacity: glowPulse.interpolate({
//                     inputRange: [0.94, 1.08],
//                     outputRange: [0.22, 0.4],
//                   }),
//                   transform: [{ scale: glowPulse }],
//                 },
//               ]}
//             />

//             <LinearGradient
//               colors={['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.025)']}
//               style={styles.card}
//             >
//               <View style={styles.topShine} />

//               <View style={styles.miniTag}>
//                 <Text style={styles.miniTagText}>Secure Access</Text>
//               </View>

//               <Text style={styles.title}>Sign In</Text>
//               <Text style={styles.subtitle}>
//                 Enter your credentials to continue with a premium experience.
//               </Text>

//               <View style={styles.form}>
//                 <View style={styles.inputGroup}>
//                   <Text style={styles.label}>Email Address</Text>
//                   <TextInput
//                     value={email}
//                     onChangeText={setEmail}
//                     placeholder="Enter your email"
//                     placeholderTextColor="rgba(255,255,255,0.34)"
//                     keyboardType="email-address"
//                     autoCapitalize="none"
//                     style={styles.input}
//                   />
//                 </View>

//                 <View style={styles.inputGroup}>
//                   <Text style={styles.label}>Password</Text>
//                   <TextInput
//                     value={password}
//                     onChangeText={setPassword}
//                     placeholder="Enter your password"
//                     placeholderTextColor="rgba(255,255,255,0.34)"
//                     secureTextEntry
//                     style={styles.input}
//                   />
//                 </View>

//                 <Animated.View
//                   style={[
//                     styles.buttonGlowWrap,
//                     {
//                       opacity: buttonGlow.interpolate({
//                         inputRange: [0.84, 1],
//                         outputRange: [0.5, 0.95],
//                       }),
//                       transform: [{ scale: buttonGlow }],
//                     },
//                   ]}
//                 >
//                   <View style={styles.buttonGlowLayer} />
//                 </Animated.View>

//                 <Pressable
//                   onPress={handleLogin}
//                   style={({ pressed }) => [
//                     styles.signInWrap,
//                     pressed && styles.buttonPressed,
//                   ]}
//                 >
//                   <LinearGradient
//                     colors={['#D8A27A', '#B97C51', '#8D593B']}
//                     start={{ x: 0, y: 0 }}
//                     end={{ x: 1, y: 1 }}
//                     style={styles.signInButton}
//                   >
//                     <Text style={styles.signInText}>
//                       {loading ? 'Signing In...' : 'Sign In'}
//                     </Text>
//                   </LinearGradient>
//                 </Pressable>

//                 <Pressable
//                   onPress={() => navigation.navigate('SignUp')}
//                   style={({ pressed }) => [
//                     styles.secondaryButton,
//                     pressed && styles.buttonPressed,
//                   ]}
//                 >
//                   <Text style={styles.secondaryButtonText}>
//                     Don’t have an account? Sign Up
//                   </Text>
//                 </Pressable>
//               </View>
//             </LinearGradient>
//           </Animated.View>
//         </KeyboardAvoidingView>
//       </LinearGradient>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: '#09090C',
//   },

//   container: {
//     flex: 1,
//   },

//   background: {
//     ...StyleSheet.absoluteFillObject,
//   },

//   keyboardWrap: {
//     flex: 1,
//     justifyContent: 'center',
//     paddingHorizontal: 22,
//   },

//   cardOuterWrap: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   cardGlowBack: {
//     position: 'absolute',
//     width: '96%',
//     height: 440,
//     borderRadius: 34,
//     backgroundColor: 'rgba(185,124,81,0.14)',
//     shadowColor: '#C8875B',
//     shadowOpacity: 0.9,
//     shadowRadius: 42,
//     shadowOffset: { width: 0, height: 0 },
//     elevation: 18,
//   },

//   cardGlowSoft: {
//     position: 'absolute',
//     width: '88%',
//     height: 370,
//     borderRadius: 30,
//     backgroundColor: 'rgba(255,255,255,0.04)',
//     shadowColor: '#E0AA82',
//     shadowOpacity: 0.35,
//     shadowRadius: 28,
//     shadowOffset: { width: 0, height: 0 },
//   },

//   card: {
//     width: '100%',
//     borderRadius: 30,
//     paddingHorizontal: 22,
//     paddingVertical: 30,
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.09)',
//     backgroundColor: 'rgba(255,255,255,0.03)',
//     shadowColor: '#000',
//     shadowOpacity: 0.28,
//     shadowRadius: 22,
//     shadowOffset: { width: 0, height: 12 },
//     elevation: 14,
//     overflow: 'hidden',
//   },

//   topShine: {
//     position: 'absolute',
//     top: 0,
//     left: '18%',
//     right: '18%',
//     height: 1,
//     backgroundColor: 'rgba(255,255,255,0.16)',
//   },

//   miniTag: {
//     alignSelf: 'flex-start',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 999,
//     marginBottom: 14,
//     backgroundColor: 'rgba(216,162,122,0.12)',
//     borderWidth: 1,
//     borderColor: 'rgba(216,162,122,0.26)',
//   },

//   miniTagText: {
//     color: '#F1D2BC',
//     fontSize: 11,
//     fontWeight: '700',
//     letterSpacing: 0.5,
//   },

//   title: {
//     color: '#FFFFFF',
//     fontSize: 30,
//     fontWeight: '800',
//     marginBottom: 8,
//   },

//   subtitle: {
//     color: 'rgba(255,255,255,0.66)',
//     fontSize: 14,
//     lineHeight: 22,
//     marginBottom: 24,
//   },

//   form: {
//     gap: 14,
//   },

//   inputGroup: {
//     marginBottom: 2,
//   },

//   label: {
//     color: 'rgba(255,255,255,0.72)',
//     fontSize: 12,
//     fontWeight: '600',
//     marginBottom: 8,
//   },

//   input: {
//     minHeight: 54,
//     borderRadius: 16,
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.1)',
//     backgroundColor: 'rgba(255,255,255,0.045)',
//     paddingHorizontal: 16,
//     color: '#FFFFFF',
//     fontSize: 14,
//   },

//   buttonGlowWrap: {
//     position: 'absolute',
//     left: 8,
//     right: 8,
//     bottom: 62,
//     height: 64,
//     alignItems: 'center',
//     justifyContent: 'center',
//     zIndex: 0,
//   },

//   buttonGlowLayer: {
//     width: '94%',
//     height: 56,
//     borderRadius: 18,
//     backgroundColor: 'rgba(216,162,122,0.28)',
//     shadowColor: '#D69970',
//     shadowOpacity: 0.9,
//     shadowRadius: 26,
//     shadowOffset: { width: 0, height: 0 },
//     elevation: 14,
//   },

//   signInWrap: {
//     marginTop: 8,
//     borderRadius: 16,
//     overflow: 'hidden',
//     zIndex: 2,
//   },

//   signInButton: {
//     minHeight: 54,
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: 16,
//     shadowColor: '#D49B72',
//     shadowOpacity: 0.45,
//     shadowRadius: 16,
//     shadowOffset: { width: 0, height: 0 },
//     elevation: 12,
//   },

//   signInText: {
//     color: '#FFFFFF',
//     fontSize: 15,
//     fontWeight: '800',
//     letterSpacing: 0.3,
//   },

//   secondaryButton: {
//     minHeight: 46,
//     borderRadius: 14,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 4,
//   },

//   secondaryButtonText: {
//     color: '#E9C9B0',
//     fontSize: 13,
//     fontWeight: '700',
//   },

//   buttonPressed: {
//     opacity: 0.92,
//     transform: [{ scale: 0.995 }],
//   },
// });


import React, { useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function SignInScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const slideAnim = useRef(new Animated.Value(140)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const glowPulse = useRef(new Animated.Value(0.96)).current;
  const buttonGlow = useRef(new Animated.Value(0.92)).current;
  const shineMove = useRef(new Animated.Value(-220)).current;
  const cardBreath = useRef(new Animated.Value(0.985)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 950,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowPulse, {
            toValue: 1.04,
            duration: 2200,
            useNativeDriver: true,
          }),
          Animated.timing(glowPulse, {
            toValue: 0.96,
            duration: 2200,
            useNativeDriver: true,
          }),
        ])
      ),
      Animated.loop(
        Animated.sequence([
          Animated.timing(buttonGlow, {
            toValue: 1,
            duration: 1700,
            useNativeDriver: true,
          }),
          Animated.timing(buttonGlow, {
            toValue: 0.92,
            duration: 1700,
            useNativeDriver: true,
          }),
        ])
      ),
      Animated.loop(
        Animated.sequence([
          Animated.timing(cardBreath, {
            toValue: 1,
            duration: 2600,
            useNativeDriver: true,
          }),
          Animated.timing(cardBreath, {
            toValue: 0.985,
            duration: 2600,
            useNativeDriver: true,
          }),
        ])
      ),
      Animated.loop(
        Animated.sequence([
          Animated.delay(900),
          Animated.timing(shineMove, {
            toValue: 320,
            duration: 1800,
            useNativeDriver: true,
          }),
          Animated.delay(1200),
          Animated.timing(shineMove, {
            toValue: -220,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ),
    ]).start();
  }, [slideAnim, fadeAnim, glowPulse, buttonGlow, shineMove, cardBreath]);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.replace('Home', {
        user: {
          name: 'Bliss',
          role: 'Admin',
          email: email || 'Bliss123.com',
          phone: '+91 9876543210',
          location: 'Hyderabad, India',
          company: 'Apps Marketplace',
          department: 'Administration',
          bio: 'Welcome back to your account.',
          image: null,
        },
      });
    }, 700);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1D2433" />

      <LinearGradient
        colors={['#141B27', '#212C3D', '#182130']}
        style={styles.container}
      >
        <View style={styles.background} />

        <KeyboardAvoidingView
          style={styles.keyboardWrap}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Animated.View
            style={[
              styles.cardOuterWrap,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }, { scale: cardBreath }],
              },
            ]}
          >
            <Animated.View
              style={[
                styles.cardGlowBack,
                {
                  opacity: glowPulse.interpolate({
                    inputRange: [0.96, 1.04],
                    outputRange: [0.34, 0.68],
                  }),
                  transform: [{ scale: glowPulse }],
                },
              ]}
            />

            <Animated.View
              style={[
                styles.cardGlowSoft,
                {
                  opacity: glowPulse.interpolate({
                    inputRange: [0.96, 1.04],
                    outputRange: [0.16, 0.28],
                  }),
                  transform: [{ scale: glowPulse }],
                },
              ]}
            />

            <LinearGradient
              colors={[
                'rgba(255,255,255,0.12)',
                'rgba(255,255,255,0.05)',
                'rgba(255,255,255,0.02)',
              ]}
              style={styles.card}
            >
              <View style={styles.cardGlassOverlay} />
              <View style={styles.topShine} />

              <View style={styles.miniTag}>
                <Text style={styles.miniTagText}>Secure Access</Text>
              </View>

              <Text style={styles.title}>Sign In</Text>
              <Text style={styles.subtitle}>
                Enter your credentials to continue with a premium experience.
              </Text>

              <View style={styles.form}>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Email Address</Text>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Enter your email"
                    placeholderTextColor="rgba(255,255,255,0.42)"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={styles.input}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Password</Text>
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Enter your password"
                    placeholderTextColor="rgba(255,255,255,0.42)"
                    secureTextEntry
                    style={styles.input}
                  />
                </View>

                <Animated.View
                  style={[
                    styles.buttonGlowWrap,
                    {
                      opacity: buttonGlow.interpolate({
                        inputRange: [0.92, 1],
                        outputRange: [0.36, 0.68],
                      }),
                      transform: [{ scale: buttonGlow }],
                    },
                  ]}
                >
                  <View style={styles.buttonGlowLayer} />
                </Animated.View>

                <Pressable
                  onPress={handleLogin}
                  style={({ pressed }) => [
                    styles.signInWrap,
                    pressed && styles.buttonPressed,
                  ]}
                >
                 <LinearGradient
  colors={['#FF59DD', '#D92CFF', '#7E1FFF']}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 0 }}
  style={styles.signInButton}
>
  <View style={styles.buttonTopShine} />
  <Animated.View
    style={[
      styles.buttonSweep,
      { transform: [{ translateX: shineMove }, { rotate: '18deg' }] },
    ]}
  />
  <Text style={styles.signInText}>
    {loading ? 'Signing In...' : 'Sign In'}
  </Text>
</LinearGradient>
                </Pressable>

                <Pressable
                  onPress={() => navigation.navigate('SignUp')}
                  style={({ pressed }) => [
                    styles.secondaryButton,
                    pressed && styles.buttonPressed,
                  ]}
                >
                  <Text style={styles.secondaryButtonText}>
                    Don’t have an account? Sign Up
                  </Text>
                </Pressable>
              </View>
            </LinearGradient>
          </Animated.View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#141B27',
  },

  container: {
    flex: 1,
  },

  background: {
    ...StyleSheet.absoluteFillObject,
  },

  keyboardWrap: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
  },

  cardOuterWrap: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  cardGlowBack: {
    position: 'absolute',
    width: '97%',
    height: 470,
    borderRadius: 36,
    backgroundColor: 'rgba(77, 235, 255, 0.08)',
    shadowColor: '#4DEBFF',
    shadowOpacity: 0.85,
    shadowRadius: 36,
    shadowOffset: { width: 0, height: 0 },
    elevation: 18,
  },

  cardGlowSoft: {
    position: 'absolute',
    width: '90%',
    height: 400,
    borderRadius: 34,
    backgroundColor: 'rgba(255,255,255,0.03)',
    shadowColor: '#F6C7A1',
    shadowOpacity: 0.18,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 0 },
  },

  card: {
    width: '100%',
    borderRadius: 32,
    paddingHorizontal: 22,
    paddingVertical: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: 'rgba(255,255,255,0.04)',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 14 },
    elevation: 16,
    overflow: 'hidden',
  },

  cardGlassOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },

  topShine: {
    position: 'absolute',
    top: 0,
    left: '15%',
    right: '15%',
    height: 1.2,
    backgroundColor: 'rgba(255,255,255,0.22)',
  },

  miniTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    marginBottom: 16,
    backgroundColor: 'rgba(103, 232, 240, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(103, 232, 240, 0.24)',
  },

  miniTagText: {
    color: '#D8FAFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
    marginBottom: 8,
  },

  subtitle: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 24,
  },

  form: {
    gap: 14,
  },

  inputGroup: {
    marginBottom: 2,
  },

  label: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },

  input: {
    minHeight: 56,
    borderRadius: 18,
    borderWidth: 1.3,
    borderColor: 'rgba(77, 235, 255, 0.34)',
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingHorizontal: 16,
    color: '#FFFFFF',
    fontSize: 15,
    shadowColor: '#4DEBFF',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },

  buttonGlowWrap: {
    position: 'absolute',
    left: 8,
    right: 8,
    bottom: 62,
    height: 66,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 0,
  },

 buttonGlowLayer: {
  width: '95%',
  height: 58,
  borderRadius: 18,
  backgroundColor: 'rgba(217, 44, 255, 0.18)',
  shadowColor: '#D92CFF',
  shadowOpacity: 0.5,
  shadowRadius: 18,
  shadowOffset: { width: 0, height: 0 },
  elevation: 10,
},
  signInWrap: {
    marginTop: 10,
    borderRadius: 18,
    overflow: 'hidden',
    zIndex: 2,
  },

signInButton: {
  minHeight: 58,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 18,
  shadowColor: '#D92CFF',
  shadowOpacity: 0.24,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 0 },
  elevation: 7,
  overflow: 'hidden',
},
  buttonTopShine: {
    position: 'absolute',
    top: 0,
    left: 10,
    right: 10,
    height: 1.4,
    backgroundColor: 'rgba(255,255,255,0.42)',
  },

  buttonSweep: {
    position: 'absolute',
    top: -8,
    width: 52,
    height: 84,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },

  signInText: {
    color: '#2E1C10',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.35,
  },

  secondaryButton: {
    minHeight: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },

  secondaryButtonText: {
    color: 'rgba(255,255,255,0.84)',
    fontSize: 13,
    fontWeight: '600',
  },

  buttonPressed: {
    opacity: 0.94,
    transform: [{ scale: 0.992 }],
  },
});