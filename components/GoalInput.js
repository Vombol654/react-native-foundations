import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Modal,
  Image,
} from "react-native";
const GoalInput = (props) => {
  const [enteredGoaltext, setEnteredGoalText] = useState("");
  function goalInputHandler(enteredText) {
    setEnteredGoalText(enteredText);
  }
  return (
    <Modal visible={props.visible} animationType="slide">
      <View style={styles.appHeaderContainer}>
        <Image
          source={require("../assets/images/goal.png")}
          style={styles.imageStyle}
        />
        <TextInput
          placeholder="Your Course Goal"
          style={styles.textInput}
          onChangeText={goalInputHandler}
          value={enteredGoaltext}
        />
        <View style={styles.buttonContainer}>
          <Button
            title="Add Goal"
            onPress={() => {
              props.onAddGoal(enteredGoaltext);
              setEnteredGoalText("");
            }}
            color="#5e0acc"
          />
          <Button
            title="Cancel"
            onPress={props.onHandleCancel}
            color="#f31282"
          />
        </View>
      </View>
    </Modal>
  );
};

export default GoalInput;
const styles = StyleSheet.create({
  appHeaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    // margin: 24,
    marginBottom: 12,
    // borderBottomWidth: 1,
    // borderBottomColor: "#ccc",
    backgroundColor: "#311b6b",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#e4d0ff",
    backgroundColor: "#e4d0ff",
    color: "#120438",
    borderRadius: 6,
    padding: 16,
    width: "70%",
    marginRight: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    marginTop: 30,
    gap: 20,
  },
  imageStyle: {
    height: 40,
    width: "10%",
    // objectFit: cover,
  },
});
