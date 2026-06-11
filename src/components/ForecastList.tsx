import React from 'react';
import { View, Text, FlatList, Image } from 'react-native';
import { styles } from '../../styles';

interface Props {
    data: any[];
    title: string;
    getTemp: (c: number, f: number) => number;
}

export const ForecastList = ({ data, title, getTemp }: Props) => {
    return (
        <View style={styles.forecastContainer}>
            <Text style={styles.forecastTitle}>{title}</Text>
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={data}
                keyExtractor={(item) => item.time_epoch.toString()}
                renderItem={({ item }) => {
                    const dateParts = item.time.split(' ')[0].split('-');
                    const month = new Date(item.time).toLocaleString('default', { month: 'short' }).toUpperCase();
                    const day = dateParts[2];

                    return (
                        <View style={styles.hourCard}>
                            <Text style={styles.dateText}>{month}</Text>
                            <Text style={styles.dayText}>{day}</Text>
                            <Text style={styles.hourText}>{item.time.split(' ')[1].substring(0, 5)}</Text>
                            <Image source={{ uri: `https:${item.condition.icon}` }} style={styles.weatherIcon} />
                            <Text style={styles.tempText}>{getTemp(item.temp_c, item.temp_f)}°</Text>
                        </View>
                    );
                }}
            />
        </View>
    );
};