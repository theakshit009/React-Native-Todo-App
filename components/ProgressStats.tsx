import { View, Text } from 'react-native'
import React from 'react'
import useTheme from '@/hooks/useTheme'
import { createSettingsStyles } from '@/assets/styles/settings.styles'
import { useQuery } from 'convex/react'
import { api } from '@/convex/_generated/api'
import { todo } from 'node:test'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'

const ProgressStats = () => {

    const {colors} = useTheme()
    
    const settignsStyles = createSettingsStyles(colors)

    const todos = useQuery(api.todos.getTodos)

    const totalTodos = todos ? todos.length : 0

    const completedTodos =  todos ? todos.filter((todo) => todo.isCompleted).length : 0

    const activeTodo = totalTodos - completedTodos


  return (
    <LinearGradient colors={colors.gradients.surface} style={settignsStyles.section}>
      <Text style={settignsStyles.sectionTitle}>Your Progress</Text>
      <View style={settignsStyles.statsContainer}>
          <LinearGradient colors={colors.gradients.background} style={[settignsStyles.statCard, {borderLeftColor: colors.primary}]}>
          <View style={settignsStyles.statIconContainer}>
            <LinearGradient colors={colors.gradients.primary} style={settignsStyles.statIcon}>
              <Ionicons name='list' size={20} color="#fff" />
            </LinearGradient>
          </View>
          <View>
            <Text style={settignsStyles.statNumber}>
              {totalTodos}
            </Text>
            <Text style={settignsStyles.statLabel}>
              Total Todos
            </Text>
          </View>
        </LinearGradient>
        <LinearGradient colors={colors.gradients.background} style={[settignsStyles.statCard, {borderLeftColor: colors.success}]}>
          <View style={settignsStyles.statIconContainer}>
            <LinearGradient colors={colors.gradients.success} style={settignsStyles.statIcon}>
              <Ionicons name='checkmark-circle' size={20} color="#fff" />
            </LinearGradient>
          </View>
          <View>
            <Text style={settignsStyles.statNumber}>
              {completedTodos}
            </Text>
            <Text style={settignsStyles.statLabel}>
              Completed Todos
            </Text>
          </View>
        </LinearGradient>
        <LinearGradient colors={colors.gradients.background} style={[settignsStyles.statCard, {borderLeftColor: colors.warning}]}>
          <View style={settignsStyles.statIconContainer}>
            <LinearGradient colors={colors.gradients.warning} style={settignsStyles.statIcon}>
              <Ionicons name='time' size={20} color="#fff" />
            </LinearGradient>
          </View>
          <View>
            <Text style={settignsStyles.statNumber}>
              {activeTodo}
            </Text>
            <Text style={settignsStyles.statLabel}>
              Active Todos
            </Text>
          </View>
        </LinearGradient>
      </View>
    </LinearGradient>
  )
}

export default ProgressStats