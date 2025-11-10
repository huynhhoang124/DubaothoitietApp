// App.tsx
import React, {useRef, useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import Bai1DanhThiep from './src/screens/Bai1DanhThiep';
import Bai2DiemTB from './src/screens/Bai2DiemTB';
import Bai3DoiMau from './src/screens/Bai3DoiMau';
import Bai4Todo from './src/screens/Bai4Todo';

const {width} = Dimensions.get('window');

export default function App() {
  const [screen, setScreen] = useState(0); // 0..3
  const scrollRef = useRef<ScrollView>(null);

  const goToPage = (index: number) => {
    setScreen(index);
    scrollRef.current?.scrollTo({x: index * width, animated: true});
  };

  const handleScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const page = Math.round(e.nativeEvent.contentOffset.x / width);
    setScreen(page);
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#eef2f7'}}>
      {/* thanh chọn bài */}
      <View style={styles.topBarWrapper}>
        <View style={styles.menu}>
          <MenuBtn title="Bài 1" active={screen === 0} onPress={() => goToPage(0)} />
          <MenuBtn title="Bài 2" active={screen === 1} onPress={() => goToPage(1)} />
          <MenuBtn title="Bài 3" active={screen === 2} onPress={() => goToPage(2)} />
          <MenuBtn title="Bài 4" active={screen === 3} onPress={() => goToPage(3)} />
        </View>
      </View>

      {/* nội dung vuốt ngang */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}>
        {/* mỗi trang cách top 16 để không dính menu */}
        <View style={styles.page}>
          <Bai1DanhThiep />
        </View>
        <View style={styles.page}>
          <Bai2DiemTB />
        </View>
        <View style={styles.page}>
          <Bai3DoiMau />
        </View>
        <View style={styles.page}>
          <Bai4Todo />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const MenuBtn = ({
  title,
  onPress,
  active,
}: {
  title: string;
  onPress: () => void;
  active?: boolean;
}) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.menuBtn, active && {backgroundColor: '#2563eb'}]}>
    <Text style={{color: active ? '#fff' : '#000', fontWeight: active ? '600' : '400'}}>
      {title}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  topBarWrapper: {
    paddingHorizontal: 12,
    paddingTop: 6,
  },
  menu: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 6,
    borderRadius: 12,
    justifyContent: 'space-between',
    gap: 6,
    // đổ bóng
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  menuBtn: {
    backgroundColor: '#e2e8f0',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },
  page: {
    width,
    paddingTop: 16, // lùi xuống cho đẹp
    paddingHorizontal: 12,
  },
});
