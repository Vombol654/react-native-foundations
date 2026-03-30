import React from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
const GoalItem = ({ itemData, onhandleCourseDelete }) => {
  return (
    <View style={styles.goalItem}>
      <Pressable
        android_ripple={{ color: "#d1d1d1" }}
        style={({ pressed }) => pressed && styles.pressedItem}
        onPress={() => {
          console.log("goalItem", itemData.id);
          onhandleCourseDelete(itemData.id);
        }}>
        <Text style={styles.goalText}>{itemData.text}</Text>
      </Pressable>
    </View>
  );
};

export default GoalItem;

const styles = StyleSheet.create({
  goalItem: {
    margin: 8,

    borderRadius: 6,
    backgroundColor: "#5e0acc",
  },
  pressedItem: {
    opacity: 0.5,
  },
  goalText: {
    color: "white",
    padding: 8,
  },
});
