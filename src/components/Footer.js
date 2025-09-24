import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Footer = () => {
  const navItem = [
    {
      title: 'Home',
      img: 'https://cdn-icons-png.flaticon.com/128/1946/1946436.png',
    },
    {
      title: 'Search',
      img: 'https://cdn-icons-png.flaticon.com/128/151/151773.png',
    },
    {
      title: 'Bookings',
      img: 'https://cdn-icons-png.flaticon.com/128/7322/7322293.png',
    },
    {
      title: 'Profile',
      img: 'https://cdn-icons-png.flaticon.com/128/1077/1077114.png',
    },
  ];
  return (
    <View style={{ flexDirection: 'row', position:"fixed", bottom:0, left:0, width:"100%", marginBottom:10 }}>
      {navItem?.map((v, i) => {
        return (
          <View
            style={{
              width: '25%',
              opacity: i == 0 ? 1 : 0.5,
              borderTopColor: i == 0 ? 'black' : 'white',
              borderTopWidth: 2,
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
              <Image
                source={{
                  uri: v?.img,
                }}
                style={{ height: 25, width: 25, margin: 5 }}
                resizeMode="contain"
              />
            </View>

            <Text style={{ textAlign: 'center', color: 'black' }}>
              {v?.title}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

export default Footer;

const styles = StyleSheet.create({});
