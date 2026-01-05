import { createHomeStyles } from "@/assets/styles/home.styles";
import { api } from "@/convex/_generated/api";
import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { useMutation, useQuery } from "convex/react";
import { Alert, FlatList, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {LinearGradient} from "expo-linear-gradient"
import Header from "../../components/Header";
import TodoInput from "@/components/TodoInput";
import LoadingSpinner from "@/components/LoadingSpinner"
import { Doc, Id } from "@/convex/_generated/dataModel";
import { Ionicons } from "@expo/vector-icons";
import EmptyState from "@/components/EmptyState";
import { useState } from "react";

type Todo = Doc<"todos">

export default function Index() {

  const {colors} = useTheme()

  const [editingId, setEdittingId] = useState<Id<"todos"> | null>(null)

  const [editText, setEditText] = useState("")

  const homeStyles = createHomeStyles(colors)

  const todos = useQuery(api.todos.getTodos)

  const isLoading = todos === undefined

  const toggleTodo = useMutation(api.todos.toggleTodo)

  const deleteTodo = useMutation(api.todos.deleteTodo)

  const updateTodo = useMutation(api.todos.updateTodo)
  
  const handleToggle = async (id: Id<"todos">) => {
    try {
      await toggleTodo({id})
    } catch (error) {
      console.log(error)
      Alert.alert("Error", "Failed to Change Status")
    }
  }

  const handleEditTodo = (todo: Todo) => {
    setEditText(todo.text)
    setEdittingId(todo._id)
  }

  const handleSaveEdit = async() => {
    if(editingId){
      try {
      await updateTodo({id: editingId, text: editText.trim()})
      setEdittingId(null)
      setEditText("")
    } catch (error) {
      console.log(error)
      Alert.alert("Failed to update todo")
    }
    }
  }

  const handleDeleteTodo = async (id: Id<"todos">) => {
    Alert.alert("Delete Todo", "Are you sure you want to delete this todo?", [
      {text: "Cancel", style:"cancel"},
      {text: "Delete", style: "destructive", onPress: () => deleteTodo({id})}
    ])
  }
  
  const renderTodoItem = ({item}: {item: Todo}) => {

    const isEditting = editingId === item._id

    return (
      <View style={homeStyles.todoItemWrapper}>
        <LinearGradient colors={colors.gradients.surface}
        style={homeStyles.todoItem}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}>
          <TouchableOpacity
            style={homeStyles.checkbox}
            activeOpacity={0.7}
            onPress={() => handleToggle(item._id)}
          >
            <LinearGradient
              colors={item.isCompleted ? colors.gradients.success : colors.gradients.muted}
              style={[homeStyles.checkboxInner, { borderColor: item.isCompleted ? "transparent" : colors.border}]}
              >
                {item.isCompleted && <Ionicons name="checkmark" size={18} color="#ffffff" />}
              </LinearGradient>
          </TouchableOpacity>
          {isEditting ? (
            <View style={homeStyles.editContainer}>
              <TextInput
                style={homeStyles.editInput}
                value={editText}
                onChangeText={setEditText}
                autoFocus
                multiline
                placeholder="Edit your Todo..."
                placeholderTextColor={colors.textMuted}
              />
              <View style={homeStyles.editButton}>
                <TouchableOpacity
                  onPress={handleSaveEdit} activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={colors.gradients.success} style={homeStyles.editButton}
                  >
                    <Ionicons name="checkmark" size={16} color="#fff" />
                    <Text style={homeStyles.editButtonText}>
                      Save
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleSaveEdit} activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={colors.gradients.muted} style={homeStyles.editButton}
                  >
                    <Ionicons name="close" size={16} color="#fff" />
                    <Text style={homeStyles.editButtonText}>
                      Cancel
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
            
          ):(
            <View style={homeStyles.todoTextContainer}>
            <Text style={[
              homeStyles.todoText,
              item.isCompleted && {
                textDecorationLine: "line-through",
                color: colors.textMuted,
                opacity: 0.6
              }
            ]} >
              {item.text}
            </Text>
            <View style={homeStyles.todoActions}>
              <TouchableOpacity onPress={() => handleEditTodo(item)} activeOpacity={0.8}>
                <LinearGradient colors={colors.gradients.warning} style={homeStyles.actionButton}>
                  <Ionicons name="pencil" size={14}color="#ffffff" />
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDeleteTodo(item._id)} activeOpacity={0.8}>
                <LinearGradient colors={colors.gradients.danger} style={homeStyles.actionButton}>
                  <Ionicons name="trash" size={14}color="#ffffff" />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
          )}
        </LinearGradient>
      </View>
    )
  }
  
  if(isLoading) return <LoadingSpinner />
  
  return (
    <LinearGradient colors={colors.gradients.background} style={homeStyles.container}>
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={homeStyles.safeArea}>
        <Header />
        <TodoInput />

        <FlatList
          data={todos}
          renderItem={renderTodoItem}
          keyExtractor={(item) => item._id}
          style={homeStyles.todoList}
          contentContainerStyle={homeStyles.todoListContent}
          ListEmptyComponent={<EmptyState />}
        />


      </SafeAreaView>
    </LinearGradient>
  );
}


