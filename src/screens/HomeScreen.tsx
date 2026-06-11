import React, { useState, useRef, useEffect } from 'react';
import { Animated, ImageBackground, View, ActivityIndicator, StatusBar, TouchableOpacity, Text, StyleSheet } from 'react-native';
import NetInfo from "@react-native-community/netinfo";
import { useWeather } from '../hooks/useWeather';
import { WeatherHeader } from '../components/WeatherHeader';
import { WeatherDetails } from '../components/WeatherDetails';
import { ForecastList } from '../components/ForecastList';
import { styles } from '../../styles';

export default function HomeScreen() {
    const [isFahrenheit, setIsFahrenheit] = useState(false);
    const [isEnglish, setIsEnglish] = useState(false);
    const [isConnected, setIsConnected] = useState<boolean | null>(true);

    const fadeAnim = useRef(new Animated.Value(1)).current;
    const { data, loading, error, refreshWeather, clearError } = useWeather('New York');

    const getTemp = (c: number, f: number) => Math.round(isFahrenheit ? f : c);

    const labels = {
        ES: { viento: 'Viento', humedad: 'Humedad', aire: 'Calidad Aire', pronostico: 'Próximas horas', buena: 'Buena', regular: 'Regular' },
        EN: { viento: 'Wind', humedad: 'Humidity', aire: 'Air Quality', pronostico: 'Next hours', buena: 'Good', regular: 'Fair' }
    };
    const t = isEnglish ? labels.EN : labels.ES;

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            setIsConnected(state.isConnected);
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (error || isConnected === false) {
            const timer = setTimeout(() => {
                clearError();
            }, 4000);
            return () => clearTimeout(timer);
        }

        Animated.timing(fadeAnim, {
            toValue: loading ? 0.3 : 1,
            duration: loading ? 300 : 500,
            useNativeDriver: true,
        }).start();
    }, [loading, error, isConnected]);

    const handleSearch = (newCity: string) => {
        if (!isConnected) {
            alert(isEnglish ? "No internet connection" : "No tienes acceso a internet");
            return;
        }
        refreshWeather(newCity);
    };

    return (
        <ImageBackground source={require('../../assets/images/background.jpg')} style={styles.container}>
            <StatusBar barStyle="light-content" />

            {(error || isConnected === false) && (
                <View style={{ position: 'absolute', top: 50, width: '100%', padding: 20, zIndex: 20 }}>
                    <View style={{ backgroundColor: 'rgba(255, 0, 0, 0.8)', padding: 15, borderRadius: 10 }}>
                        <Text style={{ color: '#fff', textAlign: 'center' }}>
                            {isConnected === false
                                ? (isEnglish ? "No internet access" : "Sin acceso a internet")
                                : error}
                        </Text>
                    </View>
                </View>
            )}

            {loading && (
                <View style={[StyleSheet.absoluteFillObject, { justifyContent: 'center', alignItems: 'center', zIndex: 10 }]}>
                    <ActivityIndicator size="large" color="#fff" />
                </View>
            )}

            <Animated.View style={[{ opacity: fadeAnim, flex: 1 }]}>
                {data && data.current ? (
                    <View style={styles.overlay}>
                        <View style={styles.controlsRow}>
                            <TouchableOpacity style={styles.switchBtn} onPress={() => setIsEnglish(!isEnglish)}>
                                <Text style={styles.switchText}>{isEnglish ? "EN" : "ES"}</Text>
                            </TouchableOpacity>
                        </View>

                        <WeatherHeader
                            cityName={data.current.location.name}
                            temp={isFahrenheit ? data.current.current.temp_f : data.current.current.temp_c}
                            condition={data.current.current.condition.text}
                            onToggleUnit={() => setIsFahrenheit(!isFahrenheit)}
                            isFahrenheit={isFahrenheit}
                            onSearch={handleSearch}
                            placeholderText={isEnglish ? "Search city..." : "Buscar ciudad..."}
                        />

                        <WeatherDetails weather={data.current} labels={t} />
                        <ForecastList data={data.forecast} title={t.pronostico} getTemp={getTemp} />
                    </View>
                ) : (
                    <View />
                )}
            </Animated.View>
        </ImageBackground>
    );
}