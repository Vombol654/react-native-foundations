import React from "react";
import { Text, StyleSheet, View } from "react-native";
const ComponentsScreen = () => {
  return (
    <View>
      <Text style={styles.textStyle}>This is the component screen</Text>
      <Text>Random</Text>
    </View>
  );
};
const styles = StyleSheet.create({
  textStyle: {
    fontSize: 15,
  },
});

export default ComponentsScreen;
