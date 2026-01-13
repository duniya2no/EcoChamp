import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Spacing, BorderRadius, Typography } from '../../constants/Theme';
import { Ionicons } from '@expo/vector-icons';

interface BadgeProps {
  name: string;
  icon?: keyof typeof Ionicons.glyphMap;
  color?: string;
  style?: ViewStyle;
  size?: 'small' | 'medium' | 'large';
}

export const Badge: React.FC<BadgeProps> = ({
  name,
  icon,
  color = Colors.primary,
  style,
  size = 'medium',
}) => {
  const iconSize = size === 'small' ? 16 : size === 'large' ? 32 : 24;
  const fontSize = size === 'small' ? 10 : size === 'large' ? 16 : 12;

  return (
    <View style={[styles.badge, { backgroundColor: color + '20' }, style]}>
      {icon && (
        <Ionicons
          name={icon}
          size={iconSize}
          color={color}
          style={styles.icon}
        />
      )}
      <Text style={[styles.text, { color, fontSize }]}>{name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  icon: {
    marginRight: 4,
  },
  text: {
    ...Typography.caption,
    fontWeight: '600',
  },
});
