import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: { flex: 1 },
    overlay: { flex: 1, padding: 40, justifyContent: 'space-between', backgroundColor: 'rgba(0,0,0,0.4)' },
    controlsRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 20 },
    switchBtn: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
    switchText: { color: '#fff', fontWeight: 'bold' },
    mainInfo: { alignItems: 'center', marginTop: 20 },
    city: { fontSize: 36, color: '#fff', fontWeight: '700' },
    temp: { fontSize: 90, color: '#fff', fontWeight: '100' },
    condition: { fontSize: 22, color: '#bdc3c7' },
    detailsGrid: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 30 },
    detailBox: { alignItems: 'center' },
    label: { color: '#bdc3c7', fontSize: 16 },
    value: { color: '#fff', fontWeight: 'bold', fontSize: 17 },
    forecastContainer: { marginTop: 10, marginBottom: 20 },
    forecastTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 15,
        marginLeft: 5,
        textTransform: 'capitalize'
    },
    hourCard: { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 20, paddingVertical: 15, marginRight: 15, borderRadius: 20, alignItems: 'center', width: 90 },
    dateText: { color: '#bdc3c7', fontSize: 10, fontWeight: 'bold' },
    dayText: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
    hourText: { color: '#bdc3c7', fontSize: 12, marginBottom: 5 },
    weatherIcon: { width: 50, height: 50, marginVertical: 5 },
    tempText: { color: '#fff', fontWeight: 'bold', fontSize: 20 }
});