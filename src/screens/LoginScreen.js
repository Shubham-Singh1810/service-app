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

const LoginScreen = () => {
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
              height: 120,
              width: 120,
              opacity: 0.7,
            }}
            resizeMode="contain"
          />
        </View>
        <View style={{marginBottom:20}}>
          <Text style={{ color: '#000', fontSize: 22, fontWeight: '600', textAlign:"center" }}>
            Urban Clap
          </Text>
          <Text style={{ color: '#6B6B6B', fontSize: 12, fontWeight: '500', textAlign:"center" }}>
            We serve you best !
          </Text>
        </View>
        <View style={{ marginBottom: 15 }}>
          <Text style={styles?.label}>Email</Text>
          <TextInput
            style={styles?.input}
            placeholder="Enter Email"
          ></TextInput>
        </View>
        <View style={{ marginBottom: 15 }}>
          <Text style={styles?.label}>Password</Text>
          <TextInput
            style={styles?.input}
            placeholder="Enter Email"
          ></TextInput>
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
              Login
            </Text>
          </Pressable>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#000' }}>Doen't have any account ?</Text>
          <Pressable>
            <Text
              style={{
                color: 'blue',
                textDecorationLine: 'underline',
                fontSize: 18,
                fontWeight: '500',
                textAlign: 'center',
                marginLeft: 5,
              }}
            >
              Signup
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;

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
    padding: 10,
    marginVertical: 10,
  },
});
