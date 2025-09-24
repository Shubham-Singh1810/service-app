import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TextInput,
  Pressable,
} from 'react-native';
import React from 'react';

const SplashScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <View style={{ width: '100%', padding: 20 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/128/9321/9321551.png',
            }}
            style={{
              height: 200,
              width: 200,
              opacity: 0.7,
            }}
            resizeMode="contain"
          />
        </View>
        <View style={{ marginBottom: 20 }}>
          <Text
            style={{
              color: '#000',
              fontSize: 30,
              fontWeight: '600',
              textAlign: 'center',
            }}
          >
            Urban Clap
          </Text>
          <Text
            style={{
              color: '#6B6B6B',
              fontSize: 16,
              fontWeight: '500',
              textAlign: 'center',
            }}
          >
            We serve you best !
          </Text>
        </View>
        <View>
          <Pressable style={styles?.button}>
            <Text
              style={{
                color: '#fff',
                fontSize: 18,
                fontWeight: '500',
                textAlign: 'center',
              }}
            >
              Get Started
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 6,
    paddingHorizontal: 10,
    color: '#000',
  },
  label: {
    fontWeight: 500,
    color: '#000',
    fontSize: 16,
    marginBottom: 4,
  },
  button: {
    backgroundColor: 'blue',
    borderRadius: 6,
    padding: 12,
    marginVertical: 10,
  },
});
