import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';

export default function AddTaskScreen({ onAdd, goBack }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState("");

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Titre"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />

      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />

      <TextInput
        placeholder="Gravité (faible, moyenne, haute)"
        value={severity}
        onChangeText={setSeverity}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />

      <Button
        title="Enregistrer"
        onPress={() => onAdd({ title, description, severity })}
      />

      <Button title="Retour" onPress={goBack} />
    </View>
  );
}