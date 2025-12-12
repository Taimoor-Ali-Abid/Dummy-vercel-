// Web shim for react-native-reanimated
// This provides empty implementations for web compatibility
import { View, Text, ScrollView, FlatList, TextInput } from 'react-native';

const Easing = {
  linear: () => {},
  ease: () => {},
  quad: () => {},
  cubic: () => {},
  poly: () => {},
  sin: () => {},
  circle: () => {},
  exp: () => {},
  elastic: () => {},
  back: () => {},
  bounce: () => {},
  bezier: () => {},
  in: () => {},
  out: () => {},
  inOut: () => {},
};

const useSharedValue = (init) => ({ value: init });
const useAnimatedStyle = (style) => style;
const withTiming = (toValue) => toValue;
const withSpring = (toValue) => toValue;
const withRepeat = (animation) => animation;
const withSequence = (...animations) => animations[0];
const runOnJS = (fn) => fn;
const runOnUI = (fn) => fn;
const cancelAnimation = () => {};
const interpolate = (value, inputRange, outputRange) => outputRange[0];

// Component shims
const createAnimatedComponent = (Component) => Component;
const AnimatedView = View;
const AnimatedText = Text;
const AnimatedScrollView = ScrollView;
const AnimatedFlatList = FlatList;
const AnimatedTextInput = TextInput;

// Layout animation shims
const LayoutAnimationConfig = ({ children }) => children;
const PerformanceMonitor = () => null;

export {
  Easing,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withRepeat,
  withSequence,
  runOnJS,
  runOnUI,
  cancelAnimation,
  interpolate,
  createAnimatedComponent,
  AnimatedView,
  AnimatedText,
  AnimatedScrollView,
  AnimatedFlatList,
  AnimatedTextInput,
  LayoutAnimationConfig,
  PerformanceMonitor,
};

export default {
  Easing,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withRepeat,
  withSequence,
  runOnJS,
  runOnUI,
  cancelAnimation,
  interpolate,
  createAnimatedComponent,
  AnimatedView,
  AnimatedText,
  AnimatedScrollView,
  AnimatedFlatList,
  AnimatedTextInput,
  LayoutAnimationConfig,
  PerformanceMonitor,
};

