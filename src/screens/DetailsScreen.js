import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Chip, Divider, Surface, Text } from 'react-native-paper';
import { fetchMovieDetails } from '../services/omdb';

export default function DetailsScreen({ route }) {
  const { movie } = route.params;
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    async function loadDetails() {
      setLoading(true);
      setErrorMessage('');

      try {
        const result = await fetchMovieDetails(movie.imdbID);
        setDetails(result);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadDetails();
  }, [movie.imdbID]);

  if (loading) {
    return (
      <View style={styles.centeredContent}>
        <ActivityIndicator size="large" />
        <Text variant="bodyMedium">Carregando detalhes...</Text>
      </View>
    );
  }

  if (errorMessage || !details) {
    return (
      <View style={styles.centeredContent}>
        <Text variant="titleMedium">Não foi possível carregar os detalhes</Text>
        <Text variant="bodyMedium" style={styles.errorText}>
          {errorMessage || 'Erro desconhecido.'}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Surface style={styles.surface} elevation={2}>
        <Text variant="headlineSmall" style={styles.title}>
          {details.Title}
        </Text>
        <Chip icon="calendar">{details.Year}</Chip>
        <Divider style={styles.divider} />
        <Text variant="bodyMedium">Gênero: {details.Genre}</Text>
        <Text variant="bodyMedium">Diretor: {details.Director}</Text>
        <Text variant="bodyMedium">Atores: {details.Actors}</Text>
        <Text variant="bodyMedium">Nota IMDb: {details.imdbRating}</Text>
        <Text variant="bodyMedium" style={styles.plot}>
          {details.Plot}
        </Text>
      </Surface>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  surface: {
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  title: {
    marginBottom: 8,
  },
  divider: {
    marginVertical: 8,
  },
  plot: {
    marginTop: 8,
  },
  centeredContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  errorText: {
    textAlign: 'center',
  },
});
