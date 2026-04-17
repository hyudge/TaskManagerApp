import React from 'react';
import { View, Text, Button } from 'react-native';

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <View style={{
      padding: 10,
      borderBottomWidth: 1,
      backgroundColor: task.done ? "#d4edda" : "#fff"
    }}>
      <Text style={{ fontWeight: 'bold', fontSize: 16 }}>
        {task.title}
      </Text>

      <Text>{task.description}</Text>
      <Text>Gravité : {task.severity}</Text>
      <Text>Date : {task.date}</Text>

      <Button
        title={task.done ? "Terminé ✅" : "Marquer comme fait"}
        onPress={() => onToggle(task.id)}
      />

      <Button
        title="Supprimer"
        onPress={() => onDelete(task.id)}
      />
    </View>
  );
}