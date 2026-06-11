import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../../styles';

interface WeatherDetailsProps {
    weather: any;
    labels: { viento: string; humedad: string; aire: string; buena: string; regular: string };
}

export const WeatherDetails = ({ weather, labels }: WeatherDetailsProps) => {
    return (
        <View style={styles.detailsGrid}>
            <View style={styles.detailBox}>
                <Text style={styles.label}>{labels.viento}</Text>
                <Text style={styles.value}>{weather.current.wind_kph} km/h</Text>
            </View>

            <View style={styles.detailBox}>
                <Text style={styles.label}>{labels.humedad}</Text>
                <Text style={styles.value}>{weather.current.humidity}%</Text>
            </View>

            <View style={styles.detailBox}>
                <Text style={styles.label}>{labels.aire}</Text>
                <Text style={styles.value}>
                    {weather.current.air_quality['us-epa-index'] === 1 ? labels.buena : labels.regular}
                </Text>
            </View>
        </View>
    );
};