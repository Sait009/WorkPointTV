import React from 'react';
import { View, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';

interface SocialLink {
  key: string;
  url: string;
  icon: React.ReactNode;
}

const socialLinks: SocialLink[] = [
  {
    key: 'youtube',
    url: 'https://youtube.com/@workpoint',
    icon: <AntDesign name="youtube" size={20} color="#fff" />,
  },
  {
    key: 'facebook',
    url: 'https://facebook.com/workpoint',
    icon: <MaterialCommunityIcons name="facebook" size={24} color="#fff" />,
  },
  {
    key: 'instagram',
    url: 'https://instagram.com/workpoint',
    icon: <AntDesign name="instagram" size={24} color="#fff" />,
  },
  {
    key: 'x',
    url: 'https://x.com/workpoint',
    icon: <FontAwesome6 name="x-twitter" size={18} color="#fff" />,
  },
  {
    key: 'tiktok',
    url: 'https://tiktok.com/@workpoint',
    icon: <FontAwesome5 name="tiktok" size={18} color="#fff" />,
  },
];

export const SocialLinks: React.FC = () => {
  const handlePress = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  return (
    <View style={styles.container}>
      {socialLinks.map(link => (
        <TouchableOpacity
          key={link.key}
          onPress={() => handlePress(link.url)}
          activeOpacity={0.7}
        >
          <View style={styles.iconCircle}>{link.icon}</View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 30,
    gap: 15,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#252424',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
});

export default SocialLinks;
