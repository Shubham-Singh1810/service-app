import { View, Text } from 'react-native'
import React from 'react'
import LoginScreen from './src/screens/LoginScreen'
import SplashScreen from './src/screens/SplashScreen'
import HomeScreen from './src/screens/HomeScreen'
import SignupScreen from './src/screens/SignupScreen'

const App = () => {
  return (
    <View style={{flex:1}}>
      <SplashScreen/>
      {/* <LoginScreen/> */}
      {/* <SignupScreen/> */}
      {/* <HomeScreen/> */}
    </View>
  )
}

export default App