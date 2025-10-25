import React, {useEffect, useState} from 'react';
import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import MovieCard from '../components/MovieCard';

export default function HomeScreen({navigation}) {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts');
                const data = await response.json();
                setMovies(data.slice(0, 10)); // Get first 10 fake "movies"
            } catch (error) {
                console.error('API error:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large"/>
            </View>
        );
    }

    if (!movies || movies.length === 0) {
        return (
            <View style={styles.center}>
                <Text>No movies available.</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={movies}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({item}) => (
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Details', {movie: item})}
                    >
                        <MovieCard title={item.title} description={item.body}/>
                    </TouchableOpacity>
                )}
                showsVerticalScrollIndicator={false} // ✅ boolean, not string
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
