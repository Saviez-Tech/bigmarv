// app/(tabs)/index.tsx
import { VideoCard } from '@/components/feed/VideoCard';
import { DUMMY_VIDEOS } from '@/data/videos';
import React, { useCallback, useRef, useState } from 'react';
import { Dimensions, FlatList, StyleSheet, View, ViewToken } from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

// Tab bar is position:'absolute', floats OVER content.
// Cards fill the full screen height — content inside is
// offset upward using useSafeAreaInsets + TAB_METRICS.
const CARD_HEIGHT = SCREEN_HEIGHT;

export default function HomeScreen() {
  const [activeIndex, setActiveIndex] = useState(0);

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setActiveIndex(viewableItems[0].index!);
      }
    }, []
  );

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 60 });

  return (
    <View style={styles.container}>
      <FlatList
        data={DUMMY_VIDEOS}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <VideoCard
            item={item}
            isActive={index === activeIndex}
            cardHeight={CARD_HEIGHT}
          />
        )}
        pagingEnabled
        snapToInterval={CARD_HEIGHT}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig.current}
        getItemLayout={(_, index) => ({
          length: CARD_HEIGHT,
          offset: CARD_HEIGHT * index,
          index,
        })}
        removeClippedSubviews
        maxToRenderPerBatch={2}
        windowSize={3}
        initialNumToRender={1}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
});