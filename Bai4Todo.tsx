// src/screens/Bai4Todo.tsx
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
} from 'react-native';

type Todo = {
    id: string;
    title: string;
};

const Bai4Todo = () => {
    const [text, setText] = useState('');
    const [todos, setTodos] = useState<Todo[]>([]);

    const handleAdd = () => {
        if (!text.trim()) return;
        setTodos(prev => [{ id: Date.now().toString(), title: text.trim() }, ...prev]);
        setText('');
    };

    const handleDelete = (id: string) => {
        setTodos(prev => prev.filter(item => item.id !== id));
    };

    return (
        <View style={styles.screen}>
            <Text style={styles.title}>Danh sách công việc</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
                <TextInput
                    style={[styles.input, { flex: 1 }]}
                    placeholder="Nhập công việc..."
                    value={text}
                    onChangeText={setText}
                />
                <TouchableOpacity style={styles.btn} onPress={handleAdd}>
                    <Text style={styles.btnText}>Thêm</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                style={{ marginTop: 16 }}
                data={todos}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onLongPress={() => handleDelete(item.id)}
                        style={styles.todoItem}>
                        <Text style={{ flex: 1 }}>{item.title}</Text>
                        <TouchableOpacity onPress={() => handleDelete(item.id)}>
                            <Text style={{ color: 'red', fontWeight: 'bold' }}>X</Text>
                        </TouchableOpacity>
                    </TouchableOpacity>
                )}
                ListEmptyComponent={<Text>Chưa có công việc nào</Text>}
            />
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
    },
    btn: {
        backgroundColor: '#2563eb',
        paddingHorizontal: 16,
        borderRadius: 10,
        justifyContent: 'center',
        marginLeft: 4,
    },
    btnText: { color: '#fff', fontWeight: '600' },
    todoItem: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 10,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
});

export default Bai4Todo;
