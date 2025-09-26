import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function App() {
  const [tasks, setTasks] = useState([]);

  const [taskText, setTaskText] = useState('');

  const [message, setMessage] = useState('')

  const addTask = () => {
    if (taskText.trim() === '') {
      setMessage("Add task to list")
    }
    const newTask = {
      id: Date.now().toString(),
      text: taskText,
      done: false,
    };
    setTasks([...tasks, newTask])
    setTaskText('');
    setMessage('');
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  return (

    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.heading}>📋 My Task List</Text>


      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter new task"
          value={taskText}
          onChangeText={setTaskText}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={{ color: 'white' }}>Add</Text>
        </TouchableOpacity>
      </View>

      {message ? <Text style={{ color: 'red' }}>{message}</Text> : null}

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text
              style={[styles.taskText, item.done && styles.taskTextDone]}
              onPress={() => toggleTask(item.id)}
            >
              {item.done ? "✅ " : "⬜ "} {item.text}
            </Text>

            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.deleteButton}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />

    </View>

  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff0f6',
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#d63384', 
  },

  inputRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  input: {
    flex: 1,
    borderColor: '#f783ac',
    borderWidth: 2,
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#fff',
  },

  addButton: {
    marginLeft: 8,
    backgroundColor: '#e64980',
    paddingHorizontal: 15,
    justifyContent: 'center',
    borderRadius: 12,
  },

  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#f783ac',
    shadowColor: '#d63384',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  taskText: {
    flex: 1,
    fontSize: 16,
    color: '#5c2a4d',
  },
  taskTextDone: {
    textDecorationLine: 'line-through',
    color: '#b197fc', 
  },
  deleteButton: {
    marginLeft: 10,
    fontSize: 20,
    color: '#ff4d6d',
  },
});