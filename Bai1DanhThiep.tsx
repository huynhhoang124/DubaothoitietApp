// src/screens/Bai1DanhThiep.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Bai1DanhThiep = () => {
    return (
        <View style={styles.center}>
            <View style={styles.card}>
                <View style={styles.avatar}>
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 20 }}>HH</Text>
                </View>
                <Text style={styles.name}>Huỳnh Hoàng</Text>
                <Text style={styles.job}>Sinh viên - Lập trình Mobile</Text>
                <Text style={styles.contact}>📞 0123 456 789</Text>
                <Text style={styles.contact}>📧 huynh@example.com</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    card: {
        backgroundColor: '#fff',
        width: '85%',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    avatar: {
        width: 90,
        height: 90,
        backgroundColor: '#2563eb',
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    name: { fontSize: 20, fontWeight: 'bold' },
    job: { color: '#555', marginTop: 4 },
    contact: { marginTop: 4 },
});

export default Bai1DanhThiep;
