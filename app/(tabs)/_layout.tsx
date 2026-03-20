// app/(tabs)/_layout.tsx
// Visible tabs: Home · [+ FAB] · Profile
// Discover, Inbox, edit-profile still registered but never shown in tab bar

import { Colors } from '@/constants/Colors';
import { FontSizes } from '@/constants/theme';
import { Tabs } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ── Bar metrics — your confirmed working values ──────────────
const BAR_HEIGHT = 80;
const BAR_RADIUS = 20;
const FAB_RADIUS = 34;
const FAB_DIAMETER = FAB_RADIUS * 2;
const FAB_GAP = -30;
const NOTCH_RADIUS = FAB_RADIUS + 8;
const BAR_WIDTH = SCREEN_WIDTH;

function buildBarPath(): string {
  const w = BAR_WIDTH;
  const h = BAR_HEIGHT;
  const r = BAR_RADIUS;
  const nx = w / 2;
  const nr = NOTCH_RADIUS;
  const al = nx - nr;
  const ar = nx + nr;
  return [
    `M ${r} 0`,
    `L ${al} 0`,
    `A ${nr} ${nr} 0 0 0 ${ar} 0`,
    `L ${w - r} 0`,
    `Q ${w} 0 ${w} ${r}`,
    `L ${w} ${h}`,
    `L 0 ${h}`,
    `L 0 ${r}`,
    `Q 0 0 ${r} 0`,
    `Z`,
  ].join(' ');
}

// ── Custom tab bar ────────────────────────────────────────────
function CustomTabBar({ state, descriptors, navigation }: any) {
  const extraBottom = 0;
  const barH = BAR_HEIGHT + extraBottom;

  // Only render the 3 tabs we care about: index, create, profile
  // Any other registered routes are invisible
  const visibleRoutes = state.routes.filter((r: any) =>
    ['index', 'create', 'profile'].includes(r.name)
  );

  return (
    <View
      style={[styles.wrapper, { bottom: 0, height: FAB_DIAMETER + FAB_GAP + barH }]}
      pointerEvents="box-none"
    >
      {/* SVG bar background with notch */}
      <Svg width={BAR_WIDTH} height={barH} style={styles.barSvg}>
        <Path d={buildBarPath()} fill="rgba(28, 28, 34, 0.97)" />
      </Svg>

      {/* Tab row — only 3 items */}
      <View style={[styles.tabRow, { height: barH }]}>
        {visibleRoutes.map((route: any) => {
          // Find actual index in full state for focus detection
          const actualIndex = state.routes.findIndex((r: any) => r.key === route.key);
          const isFocused = state.index === actualIndex;
          const isCreate = route.name === 'create';

          if (isCreate) {
            return <View key={route.key} style={styles.fabSlot} />;
          }

          const { options } = descriptors[route.key];
          const label = options.title ?? route.name;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              style={styles.tabBtn}
              onPress={onPress}
              activeOpacity={0.7}
            >
              <TabIcon name={route.name} focused={isFocused} />
              <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* FAB circle */}
      <TouchableOpacity
        style={[styles.fab, { bottom: barH + FAB_GAP }]}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('create')}
      >
        <View style={styles.fabCircle}>
          <Text style={styles.fabPlus}>+</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

// ── Icons ─────────────────────────────────────────────────────
function TabIcon({ name, focused }: { name: string; focused: boolean }) {
  const color = focused ? Colors.primary : 'rgba(180,180,190,0.75)';
  const size = 26;

  switch (name) {
    case 'index':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Path
            d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.5z"
            fill={focused ? color : 'none'}
            stroke={color} strokeWidth={1.8} strokeLinejoin="round"
          />
          <Path
            d="M9 21V12h6v9"
            stroke={focused ? '#fff' : color}
            strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
          />
        </Svg>
      );
    case 'profile':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
            stroke={color} strokeWidth={1.8}
            strokeLinecap="round" strokeLinejoin="round"
          />
          <Path
            d="M4 21c0-4 3.582-7 8-7s8 3 8 7"
            stroke={color} strokeWidth={1.8}
            strokeLinecap="round" strokeLinejoin="round"
          />
        </Svg>
      );
    default:
      return null;
  }
}

// ── Styles ─────────────────────────────────────────────────────
const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  barSvg: {
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  tabRow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  fabSlot: { flex: 1 },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
  },
  tabLabel: {
    fontSize: FontSizes.xs,
    fontWeight: '500',
    color: 'rgba(180,180,190,0.75)',
  },
  tabLabelActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    alignSelf: 'center',
    zIndex: 10,
  },
  fabCircle: {
    width: FAB_DIAMETER,
    height: FAB_DIAMETER,
    borderRadius: FAB_RADIUS,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 12,
  },
  fabPlus: {
    color: '#fff',
    fontSize: 38,
    fontWeight: '200',
    lineHeight: 42,
    marginTop: -3,
  },
});

// ── Navigator ──────────────────────────────────────────────────
export default function TabLayout() {
  return (
    <Tabs
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      {/* ✅ Visible in tab bar */}
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="create" options={{ title: '' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />

      {/* ❌ Hidden — registered so router works, never shown in tab bar */}
      <Tabs.Screen name="discover" options={{ tabBarButton: () => null }} />
      <Tabs.Screen name="inbox" options={{ tabBarButton: () => null }} />
      <Tabs.Screen name="edit-profile" options={{ tabBarButton: () => null }} />
      <Tabs.Screen name="earning" options={{ tabBarButton: () => null }} />
      <Tabs.Screen name="view-breakdown" options={{ tabBarButton: () => null }} />
      <Tabs.Screen name="view-transaction" options={{ tabBarButton: () => null }} />
      <Tabs.Screen name="withdraw" options={{ tabBarButton: () => null }} />
      <Tabs.Screen name="confirm-withdrawal" options={{ tabBarButton: () => null }} />
      <Tabs.Screen name="withdrawal-success" options={{ tabBarButton: () => null }} />
      <Tabs.Screen name="add-bank-account" options={{ tabBarButton: () => null }} />
      <Tabs.Screen name="quiz" options={{ tabBarButton: () => null }} />
      <Tabs.Screen name="quiz-result" options={{ tabBarButton: () => null }} />
      <Tabs.Screen name="gift-system" options={{ tabBarButton: () => null }} />
      <Tabs.Screen name="referral" options={{ tabBarButton: () => null }} />
    </Tabs>
  );
}