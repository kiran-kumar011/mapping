import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  SafeAreaView,
  FlatList,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  InteractionManager,
  ViewToken,
} from 'react-native';
import { ItemType } from './types';

// same expensive function but we'll memoize results
function expensiveCalculation(n: number) {
  let s = 0;
  for (let i = 0; i < 20000; i++) {
    s += Math.sin(n + i);
  }
  return s.toFixed(2);
}

const styles = StyleSheet.create({
  item: {
    padding: 12,
    height: 100,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.05)',
    marginBottom: 10,
    marginHorizontal: 10,
    borderRadius: 8,
    backgroundColor: 'green',
  },
  image: { width: 80, height: 80 },
  container: { flex: 1 },
  content: { marginLeft: 10 },
});

// Memoized item component
const Item = React.memo(function Item({
  item,
  onPress,
}: {
  item: ItemType;
  onPress: (id: number) => void;
}) {
  console.log('Rendering Item', item.id);
  useEffect(() => {
    return () => console.log('UnMounting Item', item.id);
  }, []);

  // memoize expensive computation per item
  const computed = useMemo(
    () => expensiveCalculation(item.value),
    [item.value],
  );

  return (
    <TouchableOpacity onPress={() => onPress(item.id)} style={styles.item}>
      <Image
        source={{ uri: `https://picsum.photos/id/${item.id}/2000/1200` }}
        style={styles.image}
      />
      <View style={styles.content}>
        <Text>{`#${item.id}`}</Text>
        <Text>{computed}</Text>
      </View>
    </TouchableOpacity>
  );
});

export default function OptimisedFlatList() {
  console.time('coldStartOptimised'); // measure cold start -> stop on first layout
  const [toggle, setToggle] = useState(false);
  const data = useMemo(
    () => Array.from({ length: 1000 }, (_, i) => ({ id: i, value: i })),
    [],
  );
  const coldDone = useRef(false);

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 100,
    waitForInteraction: false,
  }).current;

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      // disabled log to reduce noise
      //   console.log('viewableItems', viewableItems, viewableItems.length);
      if (coldDone.current) {
        return;
      }
      if (!viewableItems || viewableItems.length === 0) {
        return;
      }

      // Ensure renders/layouts/commits finished
      InteractionManager.runAfterInteractions(() => {
        if (coldDone.current) {
          return;
        }
        console.timeEnd('coldStartOptimised'); // stops exactly once after first visible items rendered
        coldDone.current = true;
      });
    },
    [],
  );

  // stable handler
  const handlePress = useCallback((id: number) => {
    console.log('pressed', id);
    setToggle(t => !t);
  }, []);

  //stable renderItem
  const renderItem = useCallback(
    ({ item }: { item: ItemType }) => {
      console.log('renderItem called for', item.id);
      return <Item item={item} onPress={handlePress} />;
    },
    [handlePress],
  );

  // unstable handler
  //   const handlePress = (id: number) => {
  //     console.log('pressed', id);
  //     setToggle(t => !t);
  //   };

  // unstable renderItem
  //   const renderItem = ({ item }: { item: ItemType }) => (
  //     <Item item={item} onPress={handlePress} />
  //   );

  // tuned FlatList props for better performance
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        initialNumToRender={6} // initial items to render
        maxToRenderPerBatch={4} // max items per render batch on scroll
        windowSize={7} // number of viewable windows to render
        removeClippedSubviews={true}
        updateCellsBatchingPeriod={50}
        // getItemLayout assuming fixed item height 100
        getItemLayout={(d, index) => ({
          length: 100,
          offset: 100 * index,
          index,
        })}
        viewabilityConfig={viewabilityConfig}
        onViewableItemsChanged={onViewableItemsChanged}
      />
    </SafeAreaView>
  );
}
