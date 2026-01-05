import { View, Text, Switch } from 'react-native'
import React, { useState } from 'react'
import { createSettingsStyles } from '@/assets/styles/settings.styles'
import useTheme from '@/hooks/useTheme'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'

const Prefrences = () => {

    const [isAutoSync, setIsAutoSync] = useState(true)

    const [isNotifiation, setIsNotification] = useState(true)

    const {colors, isDarkMode, toggleDarkMode} = useTheme()

    const settingsStyles = createSettingsStyles(colors)

    return (
    <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
       <Text style={settingsStyles.sectionTitle}>
        Prefrences</Text>
        <View style={settingsStyles.settingItem}>
            <View style={settingsStyles.settingLeft}>
                <LinearGradient colors={colors.gradients.primary} style={settingsStyles.settingIcon}>
                    <Ionicons name='moon' color="#fff" size={18} />    
                </LinearGradient>
                <Text style={settingsStyles.settingText}>Dark Mode</Text>    
            </View> 
            <Switch
              value={isDarkMode}  
              onValueChange={toggleDarkMode}
              thumbColor={"#fff"}
              trackColor={{
                false: colors.border, true: colors.primary
              }}
            />   
        </View> 
        <View style={settingsStyles.settingItem}>
            <View style={settingsStyles.settingLeft}>
                <LinearGradient colors={colors.gradients.warning} style={settingsStyles.settingIcon}>
                    <Ionicons name='notifications' color="#fff" size={18} />    
                </LinearGradient>
                <Text style={settingsStyles.settingText}>Notification</Text>    
            </View> 
            <Switch
            value={isNotifiation}
            onValueChange={() => setIsNotification(!isNotifiation)}
              thumbColor={"#fff"}
              trackColor={{
                false: colors.border, true: colors.primary
              }}
            />   
        </View> 
        <View style={settingsStyles.settingItem}>
            <View style={settingsStyles.settingLeft}>
                <LinearGradient colors={colors.gradients.success} style={settingsStyles.settingIcon}>
                    <Ionicons name='sync' color="#fff" size={18} />    
                </LinearGradient>
                <Text style={settingsStyles.settingText}>Auto Sync</Text>    
            </View> 
            <Switch
              value={isAutoSync}  
              onValueChange={() => setIsAutoSync(!isAutoSync)}
              thumbColor={"#fff"}
              trackColor={{
                false: colors.border, true: colors.primary
              }}
            />   
        </View> 
    </LinearGradient>
  )
}

export default Prefrences