import React from 'react';
import { View, Button, FlatList } from 'react-native';
import TaskItem from '../components/TaskItem';

export default function HomeScreen({ tasks, goToAdd, onToggle, onDelete }) {
  return (
    <View style={{ padding: 20 }}>
      <Button title="Ajouter une tâche" onPress={goToAdd} />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={onToggle} onDelete={onDelete} />
        )}
      />
    </View>
  );
}