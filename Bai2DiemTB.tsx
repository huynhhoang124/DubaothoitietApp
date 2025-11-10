// src/screens/Bai2DiemTB.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

const Bai2DiemTB = () => {
    const [toan, setToan] = useState('');
    const [ly, setLy] = useState('');
    const [hoa, setHoa] = useState('');
    const [tb, setTb] = useState<number | null>(null);

    const handleTinh = () => {
        const t = parseFloat(toan) || 0;
        const l = parseFloat(ly) || 0;
        const h = parseFloat(hoa) || 0;
        const kq = (t + l + h) / 3;
        setTb(Number.isNaN(kq) ? 0 : parseFloat(kq.toFixed(2)));
    };

    return (
        <View style={styles.screen}>
            <Text style={styles.title}>Tính điểm trung bình</Text>
            <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="Điểm Toán"
                value={toan}
                onChangeText={setToan}
            />
            <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="Điểm Lý"
                value={ly}
                onChangeText={setLy}
            />
            <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="Điểm Hóa"
                value={hoa}
                onChangeText={setHoa}
            />

            <TouchableOpacity style={styles.btn} onPress={handleTinh}>
                <Text style={styles.btnText}>Tính điểm</Text>
            </TouchableOpacity>

            {tb !== null && (
                <Text style={{ marginTop: 16, fontSize: 18 }}>
                    Điểm trung bình: <Text style={{ fontWeight: 'bold' }}>{tb}</Text>
                </Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1, padding: 16 },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
    input: {
        backgroundColor: '#fff',
        borderRadius: 10,
        paddingHorizontal: 12,
        height: 44,
        borderWidth: 1,
        borderColor: '#d1d5db',
        marginBottom: 12,
    },
    btn: {
        backgroundColor: '#2563eb',
        paddingVertical: 10,
        borderRadius: 10,
        alignItems: 'center',
    },
    btnText: { color: '#fff', fontWeight: '600' },
});

export default Bai2DiemTB;
