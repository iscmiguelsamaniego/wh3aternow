import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Animated } from 'react-native';
import { styles } from '../../styles';

interface WeatherHeaderProps {
    cityName: string;
    temp: number;
    condition: string;
    onToggleUnit: () => void;
    isFahrenheit: boolean;
    onSearch?: (city: string) => void;
    placeholderText: string;
}

export const WeatherHeader = (props: WeatherHeaderProps) => {
    const { cityName, temp, condition, onToggleUnit, isFahrenheit, onSearch, placeholderText } = props;
    const [input, setInput] = useState('');

    const handleSearch = () => {
        if (input.trim() === '') return;

        if (typeof onSearch === 'function') {
            onSearch(input);
            setInput('');
        }
    };

    return (
        <View style={styles.mainInfo}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
                <TextInput
                    style={{ flex: 1, backgroundColor: '#222', color: '#fff', padding: 12, borderRadius: 8 }}
                    placeholder={placeholderText}
                    placeholderTextColor="#666"
                    value={input}
                    onChangeText={setInput}
                    onSubmitEditing={handleSearch}
                    returnKeyType="search"
                />
            </View>

            <Text style={styles.city}>{cityName}</Text>

            <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                <Text style={styles.temp}>{temp}°</Text>
                <TouchableOpacity
                    style={[styles.switchBtn, { marginTop: 25, marginLeft: 10 }]}
                    onPress={onToggleUnit}>
                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>
                        {isFahrenheit ? "°F" : "°C"}
                    </Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.condition}>{condition}</Text>
        </View>
    );
};