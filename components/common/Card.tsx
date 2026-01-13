import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadow } from '../../constants/Theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'elevated' | 'outlined';
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  variant = 'default',
}) => {
  const cardStyles: ViewStyle[] = [styles.card];

  if (variant === 'elevated') {
    cardStyles.push(Shadow.lg);
  } else if (variant === 'outlined') {
    cardStyles.push(styles.cardOutlined);
  } else {
    cardStyles.push(Shadow.md);
  }

  return <View style={[...cardStyles, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
  },
  cardOutlined: {
    borderWidth: 1,
    borderColor: Colors.gray[200],
    ...Shadow.sm,
  },
});
