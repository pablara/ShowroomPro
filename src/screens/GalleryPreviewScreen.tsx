import React, { useState } from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useShowroomTheme } from '../theme/ThemeProvider';

type GalleryItem = {
  id: string;
  uri: string;
  isNew?: boolean;
  stackIcon?: boolean;
};

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '1',
    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhqkSmv0GUWM3bEyUuk3i28jl2wWolqYWTH6MZal2bBNqgSsD9Tihq7K7XCwFWpyaos2Lf1BgZkdJRzMPE6gnMWwUz5jHHHA8mMO6jSQRGnGsQ6B2h-13_xBU2yUjwTbxATucIyJSW4deXMUuT2J1cvrxjuMnXLSZQ5OVgaSBPAvomFFNrh7rZF5K-5HcWG6xLQkzPPW698mAkNbRgbmsxb0STn6kEVgV5vKCwKroeMv3K-ap9hTe48V4OFetJXE_VTWGtU-TB3xI',
    isNew: true,
  },
  {
    id: '2',
    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAawyKDeuEasJQFprIM4L6gZlkCcTPfab1eJicWQYajiPcndjguj2SA-T30gPJBJSaoitECgbu28pYJP3yB0yR1kg8ApUAI-1T6MfcOPc71ZJqXwwhby6Lwd1jjM6RYsoeCi_pfVBf3Hsn0_cwO0FpOQIaAde_ohg9pR6p_gQ9i_zoa56fWutmjG7qPStvqDWzEz3JcdzYYTabsKHorzlJ1CaTaOVVK3rRmUWPElfB7HIU7yS0uKKSJcyfxQOoJH13pEoSiuzT7DHM',
    stackIcon: true,
  },
  {
    id: '3',
    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFhvjC5gvQDoyCUBiaB4EQYowNlymPebsXyHAOC-Yh7mOfbIj46f_23ec1T6qaC-BMf9X-qTKSWeocJnkCdwDfO0CCepWFsBQJgETbg8eqxDOQDgN8Bh-n2tPzBrJAVR8kOfi5DIN7D5vXF2PsyfOsRFo-hhdAj-rBDtUeVwwMuFm8mDAFWRrgL9bYi5p3it40w-7vprVpo5YntDRvjI-ulTojUd0BVKzjuPEpe_WQ32DmzO_2HTtp885BoXWAcZHaR_6bixrc9TY',
  },
  {
    id: '4',
    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHeUkQkPXDPKWqaKa6kwZ9Ke8PkOdg-7yitJA-TT_iPHqeeEAqWpw52mFx2YrM0KuwwCXLsShFWbfu5SvebGeHDd7Hb_1rbL2x_Q_ByRjSSDL7E6zHgM9mAekAXNLhNt_OZBSZC7XM8u2lHBqJgNHmg18VumbWr3MngRS2OakOgsrd4rEoQpK3BaZMcrfi6qItiVpGc1QXbQoe5WDOccJXyt0ysJjqVJyuLK9zJzx_81VAjdnYG76aX-c-mDfEWEIwXaiDnP29G7U',
  },
  {
    id: '5',
    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtb4vxwbQuyBb5WyX7lfBJbDalIkSbcCasZ4tIqrORiKt2D1g5kZ7C_1chTnD17GpH2TgqM6LLc9NCltLkycWAwFlfPkY9uYBpesPUeODGYP-4zEgYbATEd_SmOp8n94XVriHiIEkynS0CXsgwG4fsgujedXIuecxnH1J0udWCvM-LOrIBJmyp59Z6vdmCTzjNhtreQ1ANYW0WQjyIk1YvDYFyGi62GuZSJOcs0RORyj_R7gJB5n5zzpqJ2h1VnFKDHUvQ1Kg3Vjw',
  },
  {
    id: '6',
    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxZsy3HLP0-wdt0xIgucnlxeJldIejRpWrGv2XfAxgsZ7CE-RbVPIWCekMEpExyNsoYnUBp5qMO6rHN6CXGH4ATRF7G287J1L0gIeRVldNEtbkjpChnSTrJu6agEca9Ty5cCotUEXey7AjAOHTyQPHKI61OhNwP5Fxsjnkv2O2Ahb_8GsFQYrWbCzFeWAECkA-TuJSkv9dvn_2gALJl36ChttoX0qVCIBxVp521bNfWB5U4jCKchXt4SePAwZSABMSxGclHviQdzA',
  },
  {
    id: '7',
    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtQVeChyP8VOS-KmLlKjsFEIk3uS1iwkZqZQeo9Pk-zb0EfhX13g9HUeM0TwovbJDG6YWUbpmAqnxK5Gct2TviufLaXwcWVyjNXFX_z0xCBTUgmAU_TCQjaPuUynn3rE83waSlC8cXPuBZhd1Nfq5nD839Vug8vzcM1SDi5y6pzjXT3kpWTXoIpazGjU86gQA6aWZ2PqqFvUQjoRx1sj-OAAw3wmTJmYKqye7udQ8zAWy4aq6c2bCGfUNwC9VW9RiTtFUsCkMZoso',
  },
  {
    id: '8',
    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFe5jkfhmVtw0zbpQwmUA_UE_HY5bFwIdXVBaWiYriS2JY_LbwFN0tgMGU11zkWf3x6eS7xOxvP0gy7LB6FzAP4sT_VcfsSRtFalBGSGUTSnPTeyTbOhsVXSDZ9MNHcifhRKTlKRJ9TBseyD7Y4NLhT4KXxtRptIfnV6yTctiBteZB78i8MhHizquL_mxkekFFl0vKCTk6_a76nFRjqhkaorBO34-twc3DVJ-YQ2KD-sYOFNuR9jN0K0j88-FbU2T0P9xahfVdYZA',
  },
  {
    id: '9',
    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASt0SUlTzw8sh6OKDn971E4fbEA1I4lioIByyr5zE-AHAtdGJ0CEAWDQgUNdwjAViHjzVVwEXpGXWehUFwrFiI6fyVOOaCLUfhxSqwW9r4J8hdaynBAdojgczryxvNqrxN8mUHCXX8AbScjck0duDjNFS8jVLgCXy-9gbDgM4tKQ_SFLWHSCPovZq6OVDMa6Olb3YQ3q5sUSLi6MsUO8UVCigChqtKdAgqaGQgUIH8njtkFxfxdHRPWp2MXX-kMBpHlwTje1hmN-Q',
  },
];

type GalleryPreviewScreenProps = {
  onBackToEditor?: () => void;
  onExport?: () => void;
};

export function GalleryPreviewScreen({ onBackToEditor, onExport }: GalleryPreviewScreenProps) {
  const theme = useShowroomTheme();
  const [activeTab, setActiveTab] = useState<'grid' | 'story'>('grid');

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="border-b bg-white/90" style={{ borderBottomColor: theme.colors.border }}>
        <View className="h-16 px-4 flex-row items-center justify-between">
          <TouchableOpacity onPress={onBackToEditor} className="h-10 w-10 items-center justify-center rounded bg-black/5">
            <Text className="text-primary text-lg">←</Text>
          </TouchableOpacity>
          <Text className="text-lg text-primary" style={{ fontFamily: theme.fonts.body, fontWeight: '700' }}>
            Preview
          </Text>
          <TouchableOpacity className="h-10 w-10 items-center justify-center rounded bg-black/5">
            <Text className="text-primary">⚙︎</Text>
          </TouchableOpacity>
        </View>

        <View className="px-4">
          <View className="flex-row border-b" style={{ borderBottomColor: theme.colors.border }}>
            <TouchableOpacity className="flex-1 items-center py-3" onPress={() => setActiveTab('grid')}>
              <Text className="text-xs uppercase tracking-widest" style={{ color: activeTab === 'grid' ? theme.colors.primary : '#94A3B8', fontWeight: '700' }}>
                ⌗ Grid View
              </Text>
              {activeTab === 'grid' ? <View className="h-0.5 mt-2 w-20" style={{ backgroundColor: theme.colors.accent }} /> : null}
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 items-center py-3" onPress={() => setActiveTab('story')}>
              <Text className="text-xs uppercase tracking-widest" style={{ color: activeTab === 'story' ? theme.colors.primary : '#94A3B8', fontWeight: '700' }}>
                ◫ Story View
              </Text>
              {activeTab === 'story' ? <View className="h-0.5 mt-2 w-20" style={{ backgroundColor: theme.colors.accent }} /> : null}
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View className="flex-1 px-4 pt-4 pb-32">
        <View className="mb-5 flex-row items-center gap-4 rounded-lg border bg-white p-4" style={{ borderColor: '#EEF0F3' }}>
          <Image
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqhw5g1DVrh7LIS5nIpS3or82Tc-B7M6cYJp4lwEOqy18wubJA_657Dv5cNnHaywILeEtjxAThArpKg1lPO6bjT1LTgILV-9XrAdN1Lc4eRkSK9g-tTCQQe8VrDzYzswKJq-0m_c5q5L3PTou7MW3ovSj73OHGUdeYRWAn5pnsLeffXU7qAkp-9d3nT8lJRYueEOM5Zy5Z_Rf28javq0ChH8-5yCcep3nsc4Dr8PF_-WNdnwteh1T6b1PqB_64QD4O3aK-GPWPJ6g' }}
            className="h-16 w-16 rounded-full"
          />
          <View className="flex-1">
            <Text className="text-primary text-base" style={{ fontWeight: '700' }}>Showroom Auto</Text>
            <Text className="text-xs text-slate-500">Premium Used Vehicles • San Francisco</Text>
            <View className="mt-2.5 flex-row gap-4">
              <Text className="text-[10px] text-slate-500 uppercase">24 Posts</Text>
              <Text className="text-[10px] text-slate-500 uppercase">1.2k Followers</Text>
              <Text className="text-[10px] text-slate-500 uppercase">450 Following</Text>
            </View>
          </View>
        </View>

        <FlatList
          data={GALLERY_ITEMS}
          numColumns={3}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          columnWrapperStyle={{ gap: 4 }}
          ItemSeparatorComponent={() => <View style={{ height: 4 }} />}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              activeOpacity={0.9}
              style={{
                width: '32.2%',
                aspectRatio: 1,
                opacity: index >= 3 ? 0.84 : 1,
                overflow: 'hidden',
                backgroundColor: '#E5E7EB',
              }}
            >
              <Image source={{ uri: item.uri }} className="h-full w-full" resizeMode="cover" />
              {item.isNew ? (
                <View className="absolute top-1 right-1 rounded px-1.5 py-0.5" style={{ backgroundColor: theme.colors.accent }}>
                  <Text className="text-[9px] font-bold text-primary">NEW</Text>
                </View>
              ) : null}
              {item.stackIcon ? (
                <View className="absolute top-1 right-1">
                  <Text className="text-white text-xs">▦</Text>
                </View>
              ) : null}
            </TouchableOpacity>
          )}
        />
      </View>

      <View className="absolute left-0 right-0 bottom-0 border-t bg-white px-4 pt-3 pb-8" style={{ borderTopColor: theme.colors.border }}>
        <View className="mb-3 flex-row items-center justify-between px-1">
          <Text className="text-xs text-slate-500">3 new photos selected</Text>
          <Text className="text-xs text-slate-500">Ready for export</Text>
        </View>
        <TouchableOpacity onPress={onExport} className="mb-2 py-4 items-center justify-center flex-row gap-2" style={{ backgroundColor: theme.colors.accent }}>
          <Text className="font-bold text-primary">Looks Good - Export</Text>
          <Text className="text-primary">→</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onBackToEditor} className="items-center py-2">
          <Text className="text-sm text-slate-500">Back to Editor</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
