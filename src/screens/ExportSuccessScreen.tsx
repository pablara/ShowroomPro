import React from 'react';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useShowroomTheme } from '../theme/ThemeProvider';

type ActionRowProps = {
  leftIcon: string;
  label: string;
  rightIcon: string;
};

function ActionRow({ leftIcon, label, rightIcon }: ActionRowProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      className="h-14 w-full flex-row items-center overflow-hidden border bg-white"
      style={{ borderColor: '#E5E7EB' }}
    >
      <View className="h-full w-14 items-center justify-center border-r" style={{ borderRightColor: '#E5E7EB' }}>
        <Text className="text-base text-primary">{leftIcon}</Text>
      </View>
      <Text className="flex-1 text-center text-sm font-bold uppercase tracking-wider text-primary">
        {label}
      </Text>
      <View className="h-full w-14 items-center justify-center">
        <Text className="text-base text-primary/50">{rightIcon}</Text>
      </View>
    </TouchableOpacity>
  );
}

type ExportSuccessScreenProps = {
  onBackToDashboard?: () => void;
};

export function ExportSuccessScreen({ onBackToDashboard }: ExportSuccessScreenProps) {
  const theme = useShowroomTheme();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 items-center justify-center px-6 py-12">
        <View className="mb-8 items-center justify-center">
          <View
            className="h-24 w-24 items-center justify-center rounded-full border bg-white"
            style={{ borderColor: '#C6A66540' }}
          >
            <Svg width={52} height={52} viewBox="0 0 24 24" fill="none">
              <Circle cx={12} cy={12} r={10} stroke="#C6A66555" strokeWidth={1.2} />
              <Path
                d="M6 12.4L10.1 16.2L18.2 8"
                stroke={theme.colors.accent}
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </View>
          <View className="absolute -z-10 h-32 w-32 rounded-full" style={{ backgroundColor: '#C6A66522' }} />
        </View>

        <View className="mb-12 items-center">
          <Text className="mb-3 text-center text-3xl text-primary" style={{ fontFamily: theme.fonts.heading }}>
            10 Images Exported
          </Text>
          <Text className="max-w-[280px] text-center text-sm leading-6 text-primary/55" style={{ fontFamily: theme.fonts.body }}>
            Your showroom assets have been processed and branded successfully.
          </Text>
        </View>

        <View className="w-full gap-3.5">
          <ActionRow leftIcon="📸" label="Post to Instagram" rightIcon="→" />
          <ActionRow leftIcon="⤓" label="Save to Device" rightIcon="→" />
          <ActionRow leftIcon="🔗" label="Copy Dropbox Link" rightIcon="⧉" />
        </View>

        <TouchableOpacity onPress={onBackToDashboard} className="mt-8 flex-row items-center gap-2 px-4 py-2">
          <Text className="text-sm text-primary/55">◫</Text>
          <Text className="text-sm font-semibold text-primary/55" style={{ fontFamily: theme.fonts.body }}>
            Back to Dashboard
          </Text>
        </TouchableOpacity>
      </View>

      <View className="h-1 w-full" style={{ backgroundColor: '#C6A66533' }}>
        <View className="h-full w-full" style={{ backgroundColor: theme.colors.accent }} />
      </View>
    </SafeAreaView>
  );
}
