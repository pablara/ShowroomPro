import React from 'react';
import {
  Image,
  ImageBackground,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { useShowroomTheme } from '../theme/ThemeProvider';

const CAMERA_BG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAnR1ASTjzyrgzHRKugG-eHYPowi6sOX9M_f-k3NVw3-nDaVV465JuUynnpSexLflCYQTmiBkQTZ0NH37yIhG7Dqi7wdA48P7LFz87ZJMilS31c5TqQKu1FEWId6Bw2lb8grMvugNppSsDIoheF34XNmYCt8TQF6rOhZ_MOvwPX7PzAswMWbLvSnZn6DOgG--TvaPYprSypmTng2FI5Wt5zvPOQRGeUW5A6MDFEzwY2IEXzlg7N93h9e1D61_CWO4iwrux0mIiYEuI';

const THUMBNAIL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA5fUyfhntxoqjzwFzvpWGqT7jRms2AL98FI5PLz5humZ5An7c312VB_4rrE_VLaftOZVotvbAGqMvHSUEnirS--sWCNzuWNwEsgw7Ayr7EKipIM1GcPESjZ_2tninKrFUCuzQ1gtStkvMOl5b2BRwMKO2mYCxP18jlcSsKZeQH2nq-1YpzxfD3O1a6K5_-uxUwPiDHbAQiUd-j1q7H4N150GSAWzufoexHfGGEyHsg-CwGeg91d6cvZqT3dWIZO7pxBpidAu89QbA';

type CaptureStudioScreenProps = {
  onClose?: () => void;
  onOpenGallery?: () => void;
  onCapture?: () => void;
};

export function CaptureStudioScreen({ onClose, onOpenGallery, onCapture }: CaptureStudioScreenProps) {
  const theme = useShowroomTheme();

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ImageBackground source={{ uri: CAMERA_BG }} className="flex-1" resizeMode="cover">
        <View className="absolute inset-0 bg-black/45" />

        <View className="absolute inset-0 px-6 pt-4 pb-8 justify-between">
          <View className="flex-row items-center justify-between mt-2">
            <TouchableOpacity onPress={onClose} className="h-10 w-10 rounded-full border border-white/20 bg-black/30 items-center justify-center">
              <Text className="text-white text-base">✕</Text>
            </TouchableOpacity>

            <View className="rounded-full border border-white/20 bg-black/45 px-4 py-2 flex-row items-center gap-2">
              <Text style={{ color: theme.colors.accent }} className="uppercase text-xs font-bold tracking-widest">
                Shot 1/10
              </Text>
              <View className="h-3 w-px bg-white/30" />
              <Text className="text-white text-sm" style={{ fontFamily: theme.fonts.body }}>
                Front 3/4
              </Text>
            </View>

            <TouchableOpacity className="h-10 w-10 rounded-full border border-white/20 bg-black/30 items-center justify-center">
              <Text className="text-white text-base">⚡</Text>
            </TouchableOpacity>
          </View>

          <View className="items-center justify-center">
            <View className="w-full max-w-[360px] aspect-[4/3] items-center justify-center">
              <Svg viewBox="0 0 400 300" width="100%" height="100%">
                <Path
                  d="M40,220 L360,220 L380,180 L350,110 L280,70 L120,70 L60,110 L20,180 Z"
                  fill="none"
                  stroke="rgba(255,255,255,0.95)"
                  strokeWidth={1.8}
                  strokeDasharray="8 4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Circle
                  cx={90}
                  cy={220}
                  r={35}
                  fill="none"
                  stroke="rgba(255,255,255,0.95)"
                  strokeWidth={1.3}
                  strokeDasharray="4 2"
                />
                <Circle
                  cx={310}
                  cy={220}
                  r={35}
                  fill="none"
                  stroke="rgba(255,255,255,0.95)"
                  strokeWidth={1.3}
                  strokeDasharray="4 2"
                />
                <Line
                  x1={200}
                  y1={50}
                  x2={200}
                  y2={250}
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth={1}
                  strokeDasharray="2 2"
                />
              </Svg>
            </View>
            <Text className="mt-4 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 text-xs font-semibold text-white/90">
              Align wheels with circles
            </Text>
          </View>

          <View className="rounded-t-3xl bg-black/65 px-4 pt-10 pb-5">
            <View className="flex-row items-center justify-between">
              <View className="flex-1 items-start">
                <TouchableOpacity onPress={onOpenGallery} className="items-center gap-1">
                  <View className="h-12 w-12 rounded-lg border border-white/20 bg-zinc-800/80 overflow-hidden items-center justify-center">
                    <Image source={{ uri: THUMBNAIL }} className="absolute inset-0 h-full w-full" resizeMode="cover" />
                    <Text className="text-white text-sm">🖼</Text>
                  </View>
                  <Text className="text-[10px] tracking-wide uppercase text-white/70">Gallery</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity onPress={onCapture} activeOpacity={0.9} className="h-20 w-20 rounded-full border-4 border-white items-center justify-center">
                <View className="h-16 w-16 rounded-full bg-white" />
              </TouchableOpacity>

              <View className="flex-1 items-end">
                <TouchableOpacity className="items-center gap-1">
                  <View className="h-12 w-12 rounded-lg border border-white/20 bg-zinc-800/80 items-center justify-center">
                    <Text className="text-white text-lg">⌗</Text>
                  </View>
                  <Text className="text-[10px] tracking-wide uppercase text-white/70">Guides</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View className="mt-6 flex-row items-center justify-center gap-2">
              <View style={{ backgroundColor: theme.colors.accent }} className="h-1 w-6 rounded-full" />
              <View className="h-1 w-1.5 rounded-full bg-white/35" />
              <View className="h-1 w-1.5 rounded-full bg-white/35" />
              <View className="h-1 w-1.5 rounded-full bg-white/35" />
              <View className="h-1 w-1.5 rounded-full bg-white/35" />
            </View>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}
