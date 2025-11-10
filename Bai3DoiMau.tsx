// src/screens/Bai3DoiMau.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const Bai3DoiMau = () => {
    const [color, setColor] = useState('#f97316');

    const handleChangeColor = () => {
        const random = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
        setColor(random);
    };

    return (
        <View style={styles.screen}>
            <Text style={styles.title}>Đổi màu nền</Text>
            <View style={[styles.colorBox, { backgroundColor: color }]} />
            <Text style={{ marginTop: 8 }}>Màu hiện tại: {color}</Text>
            <TouchableOpacity style={styles.btn} onPress={handleChangeColor}>
                <Text style={styles.btnText}>Đổi màu</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1, padding: 16 },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
    colorBox: {
        width: '100%',
        height: 140,
        borderRadius: 14,
    },
    btn: {
        backgroundColor: '#2563eb',
        marginTop: 16,
        paddingVertical: 10,
        borderRadius: 10,
        alignItems: 'center',
    },
    btnText: { color: '#fff', fontWeight: '600' },
});

export default Bai3DoiMau;
