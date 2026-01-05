import { View, Text, Alert, TouchableOpacity } from 'react-native'
import React from 'react'
import useTheme from '@/hooks/useTheme'
import { createSettingsStyles } from '@/assets/styles/settings.styles'
import { useMutation } from 'convex/react'
import { api } from '@/convex/_generated/api'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'

const DangerZone = () => {

    const {colors} = useTheme()

    const settingstyles = createSettingsStyles(colors)

    const clearAllTodos = useMutation(api.todos.clearAllTodos)

    const handleReset = async () => {
        Alert.alert(
            "Reset All Todos",
            "This will reset all your todos permanently. This action can't be undone.",
            [
                {text: "Cancel" , style: "cancel"},
                {
                    text: "Delete All",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            const result = await clearAllTodos()
                            Alert.alert(
                                "Todos Deleted",
                                `Successfully deleted ${result.deletedCount} todo${result.deletedCount === 1 ? "" : "s"}. Your App has been reset.`
                            )
                        } catch (error) {
                            console.log(error)
                            Alert.alert("Error", "Failed to delete all Todos")
                        }
                    }
                }
            ]
        )
    }
  return (
    <LinearGradient colors={colors.gradients.surface} style={settingstyles.section}>
        <Text style={settingstyles.sectionTitleDanger}>
            Danger Zone
        </Text>

        <TouchableOpacity
            style={[settingstyles.actionButton, {borderBottomWidth: 0}]}
            onPress={handleReset}
            activeOpacity={0.8}
        >
            <View style={settingstyles.actionLeft}>
                <LinearGradient colors={colors.gradients.danger} style={settingstyles.actionIcon} >
                    <Ionicons name='trash' size={18} color={"#fff"} />
                </LinearGradient>
                <Text style={settingstyles.actionTextDanger}>Reset App</Text>
            </View>
            <Ionicons name='chevron-forward' size={18} color={colors.textMuted} />
        </TouchableOpacity>
    </LinearGradient>
  )
}

export default DangerZone