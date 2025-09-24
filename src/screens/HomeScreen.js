import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TextInput,
  Pressable,
  ScrollView,
} from 'react-native';
import React from 'react';
import Footer from '../components/Footer';

const HomeScreen = () => {
  const staticsData = [
    {
      image: 'https://cdn-icons-png.flaticon.com/128/2702/2702300.png',
      title: 'Plumbing',
    },

    {
      image: 'https://cdn-icons-png.flaticon.com/128/9781/9781304.png',

      title: 'Electrician',
    },
    {
      image: 'https://cdn-icons-png.flaticon.com/128/3125/3125561.png',

      title: 'Contracter',
    },
    {
      image: 'https://cdn-icons-png.flaticon.com/128/3125/3125596.png',

      title: 'Technician',
    },
  ];
  const earningStatics = [
    {
      title: 'Total Earning',
      count: '2000',
      image: 'https://cdn-icons-png.flaticon.com/128/8436/8436616.png',
    },
    {
      title: 'Total Earning',
      count: '2000',
      image: 'https://cdn-icons-png.flaticon.com/128/8436/8436616.png',
    },
    {
      title: 'Total Earning',
      count: '2000',
      image: 'https://cdn-icons-png.flaticon.com/128/8436/8436616.png',
    },
  ];
  return (
    <View style={{ backgroundColor: '#fff' }}>
      <View
        style={{
          padding: 15,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/128/9321/9321551.png',
            }}
            style={{
              height: 50,
              width: 50,
              marginRight: 10,
              borderRadius: 10,
            }}
            resizeMode="contain"
          />
          <View>
            <Text style={{ color: '#000', fontSize: 22, fontWeight: '600' }}>
              Urban Clap
            </Text>
            <Text style={{ color: '#6B6B6B', fontSize: 12, fontWeight: '500' }}>
              We serve you best !
            </Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/128/1827/1827330.png',
            }}
            style={{ height: 24, width: 24 }}
            resizeMode="contain"
          />
          <View
            style={{
              position: 'absolute',
              zIndex: 100,
              backgroundColor: '#fff',
              left: 12,
              height: 12,
              width: 12,
              borderRadius: 5,
            }}
          >
            <Text
              style={{
                color: 'red',
                textAlign: 'center',
                fontWeight: '500',
                fontSize: 8,
              }}
            >
              2
            </Text>
          </View>
        </View>
      </View>
      <View
        style={{
          margin: 10,
          padding: 10,
          backgroundColor: 'blue',
          borderRadius: 6,
        }}
      >
        <Text style={{ color: '#fff', fontSize: 22, fontWeight: '600' }}>
          Welcome Back, Shubham User!
        </Text>
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '400' }}>
          Discover amazing services in your area
        </Text>
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '400' }}>
          Patna , 801506
        </Text>
      </View>
      <View
        style={{
          margin: 10,
          paddingHorizontal: 8,
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: 'gray',
          borderRadius: 8,
        }}
      >
        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/128/18290/18290728.png',
          }}
          style={{
            height: 20,
            width: 20,
            marginRight: 10,
          }}
          resizeMode="contain"
        />
        <TextInput placeholder="Search Services" />
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginVertical: 10,
          marginHorizontal: 15,
        }}
      >
        <Text style={{ color: '#000', fontSize: 18, fontWeight: '500' }}>
          Top Categories
        </Text>
        <Text style={{ color: 'gray', textDecorationLine: 'underline' }}>
          View all
        </Text>
      </View>
      <View
        style={{
          paddingTop: 5,
          marginHorizontal: 15,
          flexDirection: 'row',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
        }}
      >
        {staticsData?.map((v, i) => {
          return (
            <View style={styles.card} key={i}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Image
                  source={{
                    uri: v?.image,
                  }}
                  style={{
                    height: 50,
                    width: 50,
                    marginRight: 10,
                  }}
                  resizeMode="contain"
                />
              </View>
              <Text
                style={{
                  color: '#1C1C1E',
                  fontSize: 20,
                  fontWeight: '600',
                  textAlign: 'center',
                }}
              >
                {v?.title}
              </Text>
            </View>
          );
        })}
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginVertical: 10,
          marginHorizontal: 15,
        }}
      >
        <Text style={{ color: '#000', fontSize: 18, fontWeight: '500' }}>
          Top Services
        </Text>
        <Text style={{ color: 'gray', textDecorationLine: 'underline' }}>
          View all
        </Text>
      </View>
      <View style={{ paddingBottom: 10 }}>
        <ScrollView horizontal={true}>
          {staticsData?.map((v, i) => {
            return (
              <View
                style={{
                  padding: 12,
                  borderWidth: 1,
                  marginHorizontal: 10,
                  borderRadius: 6,
                  width: 100,
                  borderColor: 'gray',
                }}
                key={i}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Image
                    source={{
                      uri: v?.image,
                    }}
                    style={{
                      height: 40,
                      width: 40,
                      marginBottom: 5,
                    }}
                    resizeMode="contain"
                  />
                </View>
                <Text
                  style={{
                    color: '#1C1C1E',
                    fontSize: 12,
                    fontWeight: '600',
                    textAlign: 'center',
                  }}
                >
                  {v?.title}
                </Text>
              </View>
            );
          })}
        </ScrollView>
      </View>
        <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginVertical: 10,
          marginHorizontal: 15,
        }}
      >
        <Text style={{ color: '#000', fontSize: 18, fontWeight: '500' }}>
          Resently Added
        </Text>
        <Text style={{ color: 'gray', textDecorationLine: 'underline' }}>
          View all
        </Text>
      </View>
      <View style={{ paddingBottom: 10 }}>
        <ScrollView horizontal={true}>
          {staticsData?.map((v, i) => {
            return (
              <View
                style={{
                  padding: 12,
                  borderWidth: 1,
                  marginHorizontal: 10,
                  borderRadius: 6,
                  width: 100,
                  borderColor: 'gray',
                }}
                key={i}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Image
                    source={{
                      uri: v?.image,
                    }}
                    style={{
                      height: 40,
                      width: 40,
                      marginBottom: 5,
                    }}
                    resizeMode="contain"
                  />
                </View>
                <Text
                  style={{
                    color: '#1C1C1E',
                    fontSize: 12,
                    fontWeight: '600',
                    textAlign: 'center',
                  }}
                >
                  {v?.title}
                </Text>
              </View>
            );
          })}
        </ScrollView>
      </View>
      <Footer/>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    backgroundColor: '#FFF',
    shadowColor: 'rgba(28, 28, 30, 0.20)',
    shadowOffset: { width: 5, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 5,
    width: '48%',
    padding: 10,
    paddingVertical: 15,
    marginBottom: 15,
    borderBottomColor: 'skyblue',
    borderBottomWidth: 3,
  },
});
