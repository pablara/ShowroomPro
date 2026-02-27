import React, { useMemo, useState } from 'react';
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { useShowroomTheme } from '../theme/ThemeProvider';

type Preset = 'Showroom' | 'Outdoors' | 'Dramatic' | 'B&W';

type BatchPhoto = {
  id: string;
  label: string;
  uri: string;
};

const PHOTOS: BatchPhoto[] = [
  {
    id: '1',
    label: 'Front 3/4',
    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcGKO9stBaYi7081XeclXMagPil0F1TjqJa5Uh4ZgbhfuWdAH_kKvMvGAApCyw_VpAoj68Hj_0i79SvqJXOPKocq8pAvSfHlqEZF-IdpXE7bqDPxy1SU0D2h5W0Sl1I907HOKP_NYMLywJoEykVAxMQbn0kRlvvWxvbuAn-GBMczivpwKi6ScWZl_yPRTGCkqVOyhrorGblaRXgIEfn42LOHwbkHd3GexaK-xnFuNxSnfxezJfS7QKhPvfZZT515BGA2UVF8bVmcM',
  },
  {
    id: '2',
    label: 'Side Profile',
    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2Il9DazxwRmm3RuGneJTay2Np2HX124Y_X6or17ZhzWcKP7i4lrz0ibpu7v1aauL9StfHT2HrIax6A45kH-tcV3WsqQE676G3wMAXQOuthPGf4T7GoVh2rPCEhw5SXU_wjDyxy0IdTJN3X2xSkSXh2xvQ1AikGSXkQSTGuT7woLGVgneOliOiKrrQWRSkyrMMIASD0vvciSfVBE-e9IjzUkY2UhALx596Qb4_K7Ha-CcLFXoenM21yUmpk3QMyLTobJJH1MNHtb0',
  },
  {
    id: '3',
    label: 'Rear',
    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtDNi0Dq3d0UwGP6ddR9BGnhHnUqE5iJjWXoeqNuKJGFzlmNuXvY0RZku7W4GW5PzYWl0gctyJIfjLdL-APLnAgPv4T99USvz4M2pa6U240XantDveSpdVc3CqExIwFZsjOsPZbnVE4q6HI179O7A2j9w1uL4lMWYgXgQ6UR81Spsb-GgManOS5CLAN5wGfrPKquXybB9j2WpYhbIZjEv5tWg1bH3l8e1ghpg8DRK_VB64okyJiJ3E0_PdM3pimzdLw7lMd-KxF_8',
  },
];

const PRESETS: Preset[] = ['Showroom', 'Outdoors', 'Dramatic', 'B&W'];

type BatchEditorScreenProps = {
  onBack?: () => void;
  onPreviewGallery?: () => void;
};

export function BatchEditorScreen({ onBack, onPreviewGallery }: BatchEditorScreenProps) {
  const theme = useShowroomTheme();
  const [intensity, setIntensity] = useState(85);
  const [watermarkEnabled, setWatermarkEnabled] = useState(true);
  const [preset, setPreset] = useState<Preset>('Showroom');
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const progress = useMemo(() => Math.min(100, Math.max(0, intensity - 5)), [intensity]);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-5 py-4 border-b" style={{ borderBottomColor: theme.colors.border }}>
        <View className="flex-row items-center gap-3">
          <TouchableOpacity onPress={onBack} className="h-10 w-10 items-center justify-center rounded-full bg-black/5">
            <Text className="text-primary text-lg">←</Text>
          </TouchableOpacity>
          <View>
            <Text className="text-primary text-2xl" style={{ fontFamily: theme.fonts.heading }}>
              Batch Editor
            </Text>
            <Text className="text-[11px] uppercase tracking-widest text-primary/50" style={{ fontFamily: theme.fonts.body }}>
              Editing 10 Photos
            </Text>
          </View>
        </View>
        <TouchableOpacity>
          <Text className="text-sm font-bold" style={{ color: theme.colors.primary }}>
            Save Draft
          </Text>
          <View className="h-0.5 mt-0.5" style={{ backgroundColor: theme.colors.accent }} />
        </TouchableOpacity>
      </View>

      <View className="flex-1 bg-background">
        <View className="bg-white/95 border-b" style={{ borderBottomColor: theme.colors.border }}>
          <View className="flex-row items-center justify-between px-5 py-2.5">
            <View className="flex-row items-center gap-2">
              <Text className="text-xs font-semibold" style={{ color: theme.colors.accent }}>
                Applying Brand Standards...
              </Text>
              <View className="px-1.5 py-0.5 rounded" style={{ backgroundColor: '#C6A66520' }}>
                <Text className="text-[10px] font-bold" style={{ color: theme.colors.accent }}>
                  ✨ AI ENHANCED
                </Text>
              </View>
            </View>
            <Text className="text-xs font-bold text-primary">{progress}%</Text>
          </View>
          <View className="h-0.5 bg-gray-200">
            <View className="h-full" style={{ width: `${progress}%`, backgroundColor: theme.colors.accent }} />
          </View>
        </View>

        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            const page = Math.round(e.nativeEvent.contentOffset.x / e.nativeEvent.layoutMeasurement.width);
            setActiveImageIndex(page);
          }}
          contentContainerStyle={{ paddingVertical: 20 }}
        >
          {PHOTOS.map((photo, index) => {
            const active = index === activeImageIndex;
            return (
              <View key={photo.id} style={{ width: 360 }} className="px-5">
                <View className="relative" style={{ height: 420 }}>
                  <ImageBackground
                    source={{ uri: photo.uri }}
                    className="h-full w-full overflow-hidden"
                    imageStyle={{ opacity: active ? 1 : 0.75 }}
                    resizeMode="cover"
                  >
                    <View className="absolute top-4 left-4 px-2 py-1" style={{ backgroundColor: active ? theme.colors.accent : '#00000088' }}>
                      <Text className="text-[10px] uppercase tracking-widest font-bold text-white">{photo.label}</Text>
                    </View>
                    {watermarkEnabled ? (
                      <View className="absolute bottom-5 right-5 bg-black/35 px-3 py-1.5 border border-white/20 flex-row items-center gap-2">
                        <Text className="text-white text-xs">🏢</Text>
                        <Text className="text-white text-[10px] uppercase tracking-widest font-bold">
                          Dealer Logo
                        </Text>
                      </View>
                    ) : null}
                  </ImageBackground>
                  {active ? (
                    <View className="absolute inset-0 border-[3px]" style={{ borderColor: theme.colors.accent }} />
                  ) : null}
                </View>
              </View>
            );
          })}
        </ScrollView>

        <View className="pb-4 flex-row items-center justify-center gap-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <View
              key={index}
              className="rounded-full"
              style={{
                width: index === activeImageIndex ? 8 : 6,
                height: index === activeImageIndex ? 8 : 6,
                backgroundColor: index === activeImageIndex ? theme.colors.primary : '#D1D5DB',
                opacity: index > 2 ? 0.5 : 1,
              }}
            />
          ))}
        </View>
      </View>

      <View className="px-5 pt-5 pb-8 bg-white border-t" style={{ borderTopColor: theme.colors.border }}>
        <View className="mb-7">
          <View className="mb-2 flex-row items-center justify-between">
            <Text className="text-[11px] uppercase tracking-widest text-primary/55 font-bold">
              Global Intensity
            </Text>
            <Text className="text-sm font-bold text-primary">{intensity}%</Text>
          </View>
          <Slider
            minimumValue={0}
            maximumValue={100}
            value={intensity}
            onValueChange={(value) => setIntensity(Math.round(value))}
            minimumTrackTintColor={theme.colors.accent}
            maximumTrackTintColor="#E5E7EB"
            thumbTintColor={theme.colors.accent}
          />
        </View>

        <View className="mb-7">
          <View className="mb-3 flex-row items-center justify-between">
            <Text className="text-[11px] uppercase tracking-widest text-primary/55 font-bold">Preset</Text>
            <TouchableOpacity>
              <Text className="text-[10px] uppercase font-bold" style={{ color: theme.colors.accent }}>
                Edit Custom
              </Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
            {PRESETS.map((presetOption) => {
              const selected = presetOption === preset;
              return (
                <TouchableOpacity
                  key={presetOption}
                  className="px-5 py-2.5 border"
                  style={{
                    backgroundColor: selected ? theme.colors.primary : '#F3F4F6',
                    borderColor: selected ? theme.colors.primary : '#E5E7EB',
                  }}
                  onPress={() => setPreset(presetOption)}
                >
                  <Text
                    className="text-sm"
                    style={{
                      color: selected ? '#FFFFFF' : '#6B7280',
                      fontWeight: selected ? '700' : '500',
                    }}
                  >
                    {presetOption}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View className="border-t pt-4 flex-row items-center gap-4" style={{ borderTopColor: theme.colors.border }}>
          <View className="flex-row items-center gap-2">
            <Switch
              value={watermarkEnabled}
              onValueChange={setWatermarkEnabled}
              thumbColor="#FFFFFF"
              trackColor={{ false: '#D1D5DB', true: theme.colors.accent }}
            />
            <Text className="text-sm text-primary font-medium">Dealer Logo</Text>
          </View>

          <TouchableOpacity
            onPress={onPreviewGallery}
            className="flex-1 py-3.5 px-6 flex-row items-center justify-center gap-2"
            style={{ backgroundColor: theme.colors.accent }}
          >
            <Text className="font-bold text-primary">Preview Gallery</Text>
            <Text className="text-primary">→</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
