/* eslint-disable react-native/no-inline-styles */
// AppBaseline.js
import React, { useRef, useCallback, useState, useEffect } from 'react';
import {
  SafeAreaView,
  FlatList,
  View,
  Text,
  Image,
  TouchableOpacity,
  InteractionManager,
  ViewToken,
} from 'react-native';
import { ItemType } from './types';

// simulate expensive CPU work
function expensiveCalculation(n: number) {
  let s = 0;
  for (let i = 0; i < 20000; i++) {
    s += Math.sin(n + i);
  }
  return s.toFixed(2);
}

const Item = ({
  item,
  onPress,
}: {
  item: ItemType;
  onPress: (id: number) => void;
}) => {
  // expensive work inside render
  const computed = expensiveCalculation(item.value);
  console.log('Rendering Item', item.id);
  useEffect(() => {
    return () => console.log('UnMounting Item', item.id);
  }, []);
  // inline styles and inline callback
  return (
    <TouchableOpacity
      onPress={() => onPress(item.id)}
      style={{
        padding: 12,
        height: 100,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'yellow',
        marginBottom: 10,
        marginHorizontal: 10,
        borderRadius: 8,
      }}>
      {/* <Image
        source={{ uri: `https://picsum.photos/id/${item.id}/2000/1200` }}
        style={{ width: 80, height: 80 }}
      /> */}
      <View
        style={{
          margin: 10,
        }}>
        <Text>{`#${item.id}`}</Text>
        <Text>{computed}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default function BaseLineFlatList() {
  const [toggle, setToggle] = useState(false);
  console.time('coldStart'); // measure cold start -> stop on first layout
  const data = Array.from({ length: 1000 }, (_, i) => ({ id: i, value: i }));
  const coldDone = useRef(false);
  // viewability config: tweak percent threshold as needed
  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 100,
    waitForInteraction: false,
  }).current;
  const handlePress = (id: number) => {
    // simple press
    console.log('pressed', id);
    setToggle(!toggle);
  };

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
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
        console.timeEnd('coldStart'); // stops exactly once after first visible items rendered
        coldDone.current = true;
      });
    },
    [],
  );

  const renderItem = ({ item }: { item: ItemType }) => {
    console.log('renderItem called for', item.id);
    return <Item item={item} onPress={handlePress} />;
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={data}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
      />
    </SafeAreaView>
  );
}
