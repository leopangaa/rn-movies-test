import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';

export default function DetailScreen({route}) {
    const {movie} = route.params;

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>{movie.title}</Text>
            <Text style={styles.body}>{movie.body}</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    body: {
        fontSize: 16,
        color: '#333',
    },
});
