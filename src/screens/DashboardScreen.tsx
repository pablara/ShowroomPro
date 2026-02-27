import React from 'react';
import {
  FlatList,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useShowroomTheme } from '../theme/ThemeProvider';

type VehicleStatus = 'Ready' | 'Editing' | 'Uploaded' | 'Draft' | 'Processing';

type CarItem = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  status: VehicleStatus;
};

const FILTERS = ['All Vehicles', 'Drafts', 'Processing', 'Ready'];

const CARS: CarItem[] = [
  {
    id: '1',
    title: '2023 Tesla Model S',
    subtitle: 'Plaid Edition',
    status: 'Ready',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAF_pU9Z--3nsTFhph0v_K1vG7DC09wxEk1pRBr4UBGjOcGbTUaYBlRL-co1iF3O2coVeYbgOp0ARD-1DG0NmHJrEAy-6cg2xH4Go4ZlS2cBDHfamiwBHQaah2cGU5lFiQ_9FEV9G2ZIyVgVX9EpEYxpgLWobentMQtQuooHzs2jy0GCtFHF3zuJR0cKPMdDhTFN2xBdf4eX4tTVt3rLWzt6sPZmhgTAQWC2bnBhKHEQsbAyuOUetZc_WJOMYcTkDcuo8NwDIUuSjY',
  },
  {
    id: '2',
    title: '2019 BMW M3',
    subtitle: 'Competition Package',
    status: 'Editing',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDRHi9IhVJKjg4xX-w5dIowmmKnojg9TU0LnGHX3-WkODrcfGSXq96y2PNRDjzj6P5hzOr_UIEv34RgTwQEgBfVnK-Tqt5psQojYUMHprGBnk55KO7s-JPGszQJ4qicIH2fZOZaq1YCDvxUZ6zWGBUPggaFZSikNYmKJ-6-IyhS3mKu4akJ_lxh0Polf76-6IsGchd77Zdv3urowjJTLSlTFIjzZJ2gUmzifS_CIjI9qAmSQ1r55HuAiRwK6ChgBe_JDCY1hgbRPwc',
  },
  {
    id: '3',
    title: '2022 Range Rover',
    subtitle: 'Autobiography',
    status: 'Uploaded',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBEIGjvNWrs_b3vZLvuch3HfP3U0bADyckSi9uiCZrgDmROgxyzSU1sCUsXjIQg-TkgObdZDDquMyIRML_yB_IFAEBMeB7kDHcMOly3N8HpBvEPjrw8XiPvrnVP-Cd1KSiVzxaD7SuU47yFgpfZjntaMlxt3BJ4jUsGyJTUTWKTyxJbSjk1q7gemiFCAG9DRdTwHv3qjFZ0uFf8vu9p10I-GvjkYpbPL5vdcXGH6D7P7SSCf6kig-SBINa_zaAcm-GERwh0hU0R-cU',
  },
  {
    id: '4',
    title: '2020 Porsche 911',
    subtitle: 'Carrera 4S',
    status: 'Ready',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBBmxncjs9uHAVNw9KF2-UaTw0Hz_fs3EeVrqzxbA5ChH4Dv_OTFZnK2dP_gF4Skl05y6Wf4v4mDzvWyXBQh1yx8S1lW1buFXNpHp-bywcG84SBJOvb2R1qm6Fz3aLyl4nC9ijG4s-64IU8LtEMpRAj0jQzU0RkcvUl-thZjtKuLchdQH6836Yw1W5ng_BTsamUusW9bv8T38xC6J2mxVDGD5eNYn8a2r-6qW3BTuBk_TDdGSoLJplT7VHRGYpjNRQND0a8cciR9WA',
  },
  {
    id: '5',
    title: '2021 Mercedes AMG',
    subtitle: 'GT 63 S',
    status: 'Draft',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAZWEodygo0o7bWBEHOvqqSWB7zYu9wSIuEh0dKMtSXFvhBS_pclkjCLIBVIisX1rB0wF9tj5Nisc-Q2GfihjXDSnwdbb-VzJafRGgboNRsTql5n3D2_jl8yINU-DtbN1EuXeV57a0OaBZNa7bB-QiLgV9V4pyppwSWYLoDzk53sWwKI5YW1nmhUjLnHKu2lzSbYvGXtWxtEkNfKupU-BpCc4cKtUOxo3TpLagdZbX28xvzOtXcriPnfzwlmSSCVMQYE0SZ5TCG0Ug',
  },
  {
    id: '6',
    title: '2022 Audi RS6',
    subtitle: 'Avant',
    status: 'Processing',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuClSk5nS_bvQpiMc4Ei3v7_LwKVXVWZ5kqtSrqH0c6ZcRlnOmKo-QL0UNAeAMb4d7qXk1eWQn28N8VsudLB9sDs_qTEIWn5kmoeXTnmfKb9q24X-GdlbwfVF9BohHNuFhem_DlEry9dpo7zDbnPOsO22iqOpS1AfaQLzZ6IfDhxe80e--9zBMMAXAoJ4-ZIDgGH6lpOqFYKCKOvw2FnmozFyNaPROP7ZxBRoyRrXmCaIpX1-LzOmphtrtW-O9H-sVOQ2coFrLXUryw',
  },
];

function getBadgeStyle(status: VehicleStatus, accent: string) {
  switch (status) {
    case 'Ready':
      return { text: '#15803D', dot: '#22C55E' };
    case 'Editing':
    case 'Processing':
      return { text: accent, dot: accent };
    case 'Uploaded':
      return { text: '#2563EB', dot: '#2563EB' };
    case 'Draft':
      return { text: '#64748B', dot: '#64748B' };
  }
}

type DashboardScreenProps = {
  onStartSession?: () => void;
};

export function DashboardScreen({ onStartSession }: DashboardScreenProps) {
  const theme = useShowroomTheme();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-4 py-4 border-b" style={{ borderBottomColor: theme.colors.border }}>
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-2">
            <Text className="text-2xl" style={{ color: theme.colors.accent }}>
              ◉
            </Text>
            <Text
              className="uppercase tracking-widest text-primary text-xl"
              style={{ fontFamily: theme.fonts.heading }}
            >
              Showroom
            </Text>
          </View>
          <TouchableOpacity className="h-10 w-10 rounded-full items-center justify-center bg-black/5">
            <Text className="text-primary">⚙︎</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="flex-1">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12, gap: 10 }}
        >
          {FILTERS.map((filter, index) => {
            const active = index === 0;
            return (
              <TouchableOpacity
                key={filter}
                className="px-4 py-2 rounded-full border"
                style={{
                  backgroundColor: active ? theme.colors.primary : '#FFFFFF',
                  borderColor: active ? theme.colors.primary : theme.colors.border,
                }}
              >
                <Text
                  className="text-xs"
                  style={{
                    fontFamily: theme.fonts.body,
                    fontWeight: active ? '700' : '500',
                    color: active ? '#FFFFFF' : theme.colors.primary,
                  }}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <FlatList
          data={CARS}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 140, gap: 18 }}
          columnWrapperStyle={{ gap: 12 }}
          renderItem={({ item }) => {
            const badge = getBadgeStyle(item.status, theme.colors.accent);
            return (
              <View className="flex-1">
                <ImageBackground
                  source={{ uri: item.image }}
                  resizeMode="cover"
                  className="w-full overflow-hidden rounded-xl"
                  style={{ height: 210, backgroundColor: '#E6E8EB' }}
                >
                  <View className="absolute top-2 left-2 rounded px-2 py-1 bg-white/90">
                    <View className="flex-row items-center gap-1">
                      <View
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: badge.dot }}
                      />
                      <Text className="uppercase text-[10px] font-bold" style={{ color: badge.text }}>
                        {item.status}
                      </Text>
                    </View>
                  </View>
                </ImageBackground>
                <Text
                  className="mt-2 text-sm text-primary"
                  style={{ fontFamily: theme.fonts.heading }}
                  numberOfLines={1}
                >
                  {item.title}
                </Text>
                <Text
                  className="text-xs text-primary/60"
                  style={{ fontFamily: theme.fonts.body }}
                  numberOfLines={1}
                >
                  {item.subtitle}
                </Text>
              </View>
            );
          }}
        />
      </View>

      <View className="absolute bottom-0 left-0 right-0 px-4 pt-6 pb-5 bg-background/95">
        <TouchableOpacity
          onPress={onStartSession}
          className="h-14 rounded-lg items-center justify-center flex-row gap-2"
          style={{ backgroundColor: theme.colors.accent }}
          activeOpacity={0.9}
        >
          <Text className="text-primary">📸</Text>
          <Text
            className="uppercase tracking-wide text-primary"
            style={{ fontFamily: theme.fonts.body, fontWeight: '700' }}
          >
            Start New Session
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
