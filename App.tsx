import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { BatchEditorScreen } from './src/screens/BatchEditorScreen';
import { CaptureStudioScreen } from './src/screens/CaptureStudioScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { ExportSuccessScreen } from './src/screens/ExportSuccessScreen';
import { GalleryPreviewScreen } from './src/screens/GalleryPreviewScreen';
import { ShowroomThemeProvider, useShowroomTheme } from './src/theme/ThemeProvider';

type AppRoute = 'dashboard' | 'capture' | 'batch' | 'gallery' | 'export';

function AppFlow() {
  const [route, setRoute] = useState<AppRoute>('dashboard');
  const theme = useShowroomTheme();

  return (
    <View className="flex-1 bg-background">
      {route === 'dashboard' && <DashboardScreen onStartSession={() => setRoute('capture')} />}
      {route === 'capture' && (
        <CaptureStudioScreen
          onClose={() => setRoute('dashboard')}
          onOpenGallery={() => setRoute('gallery')}
          onCapture={() => setRoute('batch')}
        />
      )}
      {route === 'batch' && (
        <BatchEditorScreen onBack={() => setRoute('capture')} onPreviewGallery={() => setRoute('gallery')} />
      )}
      {route === 'gallery' && (
        <GalleryPreviewScreen onBackToEditor={() => setRoute('batch')} onExport={() => setRoute('export')} />
      )}
      {route === 'export' && <ExportSuccessScreen onBackToDashboard={() => setRoute('dashboard')} />}

      <SafeAreaView className="absolute right-3 top-12 rounded-md px-2 py-1" style={{ backgroundColor: '#00000060' }}>
        <Text className="text-[10px] uppercase tracking-wider text-white" style={{ color: theme.colors.accent }}>
          {route}
        </Text>
      </SafeAreaView>

      <View className="absolute left-3 right-3 bottom-3 flex-row rounded-lg border bg-white/95 p-1" style={{ borderColor: theme.colors.border }}>
        {(['dashboard', 'capture', 'batch', 'gallery', 'export'] as AppRoute[]).map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setRoute(item)}
            className="flex-1 items-center rounded py-2"
            style={{ backgroundColor: route === item ? '#1A1A1A' : 'transparent' }}
          >
            <Text className="text-[10px] uppercase" style={{ color: route === item ? '#FFFFFF' : '#1A1A1A' }}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

export default function App() {
  return (
    <ShowroomThemeProvider>
      <StatusBar style="dark" />
      <AppFlow />
    </ShowroomThemeProvider>
  );
}
