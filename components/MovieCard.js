import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export default function MovieCard({title, description}) {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>{title || 'No title available'}</Text>
            <Text numberOfLines={2} style={styles.description}>
                {description || 'No description available'}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 10,
        marginBottom: 10,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    description: {
        color: '#555',
        marginTop: 4,
    },
});
