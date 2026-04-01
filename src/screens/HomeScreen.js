import { useCallback, useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Card, Text } from 'react-native-paper';
import { fetchSpiderManMovies } from '../services/omdb';

export default function HomeScreen({ navigation }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const loadMovies = useCallback(async () => {
    setLoading(true);
    setErrorMessage('');

    try {
      const results = await fetchSpiderManMovies();
      setMovies(results);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  if (loading) {
    return (
      <View style={styles.centeredContent}>
        <ActivityIndicator size="large" />
        <Text variant="bodyMedium" style={styles.helperText}>
          Carregando filmes...
        </Text>
      </View>
    );
  }

  if (errorMessage) {
    return (
      <View style={styles.centeredContent}>
        <Text variant="titleMedium">Erro ao buscar filmes</Text>
        <Text variant="bodyMedium" style={styles.helperText}>
          {errorMessage}
        </Text>
        <Button mode="contained" onPress={loadMovies}>
          Tentar novamente
        </Button>
      </View>
    );
  }

  return (
    <FlatList
      data={movies}
      keyExtractor={(item) => item.imdbID}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => (
        <Card
          style={styles.card}
          mode="elevated"
          onPress={() => navigation.navigate('Detalhes', { movie: item })}
        >
          {item.Poster && item.Poster !== 'N/A' ? <Card.Cover source={{ uri: item.Poster }} /> : null}
          <Card.Title title={item.Title} subtitle={`Ano: ${item.Year}`} />
          <Card.Content>
            <Text variant="bodyMedium">Tipo: {item.Type}</Text>
          </Card.Content>
        </Card>
      )}
      ListHeaderComponent={<Text variant="headlineSmall">Filmes do Spider-Man</Text>}
      ListHeaderComponentStyle={styles.header}
    />
  );
}

const styles = StyleSheet.create({
  centeredContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  helperText: {
    textAlign: 'center',
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 12,
  },
  card: {
    marginBottom: 12,
  },
});
