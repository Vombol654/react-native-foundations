import { useState } from "react";
import { StyleSheet, View, TextInput, Button, FlatList } from "react-native";
import { StatusBar } from "expo-status-bar";
import GoalItem from "./components/GoalItem";
import GoalInput from "./components/GoalInput";
export default function App() {
  const [courseGoals, setCourseGoals] = useState([]);
  const [modalIsVisible, setIsModalVisible] = useState(false);
  function addGoalInputHandler(enteredGoaltext) {
    if (!enteredGoaltext || enteredGoaltext.trim() == "") {
      alert("Please Enter Some Text");
      return;
    }
    setCourseGoals((prev) => [
      ...prev,
      { id: Math.random().toString(), text: enteredGoaltext },
    ]);
    setIsModalVisible(false);
  }
  const startAddGoalHandler = () => {
    setIsModalVisible(true);
  };
  const endAddGoalHadler = () => {
    setIsModalVisible(false);
  };
  function deleteGoalHandler(id) {
    console.log("DELETING " + id);
    setCourseGoals((prev) => {
      return prev.filter((goal) => goal.id != id);
    });
  }
  return (
    <>
      <StatusBar style="light" />
      <View style={styles.appContainer}>
        <Button
          title="Add new goal"
          color="#5ec"
          onPress={startAddGoalHandler}
        />
        <GoalInput
          onAddGoal={addGoalInputHandler}
          visible={modalIsVisible}
          onHandleCancel={endAddGoalHadler}
        />
        <View style={styles.goalsContainer}>
          <FlatList
            data={courseGoals}
            renderItem={(itemData) => (
              <GoalItem
                itemData={itemData.item}
                onhandleCourseDelete={deleteGoalHandler}
              />
            )}
            keyExtractor={(item, index) => item.id}
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
  },

  goalsContainer: {
    paddingTop: 12,
    flex: 5,
  },
});
