import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  Pressable,
  ScrollView,
} from 'react-native';
import React from 'react';

const SignupScreen = () => {
  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          padding: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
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
          <Text style={styles.label}>Full Name</Text>
          <TextInput style={styles.input} placeholder="Enter Full Name" placeholderTextColor="#999" />
        </View>

        <View style={{ marginBottom: 15 }}>
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} placeholder="Enter Email" placeholderTextColor="#999" />
        </View>

        <View style={{ marginBottom: 15 }}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Password"
            placeholderTextColor="#999"
            secureTextEntry
          />
        </View>

        <View style={{ marginBottom: 15 }}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Phone Number"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
          />
        </View>

        

       

        <View>
          <Pressable style={styles.button}>
            <Text
              style={{
                color: '#fff',
                fontSize: 18,
                fontWeight: '500',
                textAlign: 'center',
              }}
            >
              Signup
            </Text>
          </Pressable>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <Text style={{ color: '#000' }}>Already have an account ?</Text>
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
              Login
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: '#000',
  },
  label: {
    fontWeight: '500',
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
