import React, { Component, ErrorInfo, ReactNode } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
} from 'react-native';
import { Colors } from '../constants/colors';

type Props = { children: ReactNode };
type State = { error: Error | null; errorInfo: ErrorInfo | null };

export class AppErrorBoundary extends Component<Props, State> {
  state: State = { error: null, errorInfo: null };

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo });
    console.error('AppErrorBoundary caught:', error, errorInfo);
  }

  handleReload = () => {
    this.setState({ error: null, errorInfo: null });
  };

  render() {
    if (this.state.error) {
      return (
        <View style={styles.container}>
          <ScrollView
            contentContainerStyle={styles.scroll}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.title}>Something went wrong</Text>
            <Text style={styles.message}>{this.state.error.message}</Text>
            {this.state.errorInfo?.componentStack && (
              <Text style={styles.stack} numberOfLines={20}>
                {this.state.errorInfo.componentStack}
              </Text>
            )}
            <Pressable style={styles.button} onPress={this.handleReload}>
              <Text style={styles.buttonText}>Reload app</Text>
            </Pressable>
          </ScrollView>
        </View>
      );
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ivoryBackground,
    padding: 24,
  },
  scroll: {
    paddingVertical: 32,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: 12,
  },
  message: {
    fontSize: 14,
    color: Colors.textDark,
    marginBottom: 16,
  },
  stack: {
    fontSize: 11,
    color: Colors.textMuted,
    fontFamily: 'monospace',
    marginBottom: 24,
  },
  button: {
    backgroundColor: Colors.primaryGold,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
