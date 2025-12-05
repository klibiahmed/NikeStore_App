import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  ScrollView,
  Pressable,
  useWindowDimensions,
} from 'react-native';

const ProductDetailsScreen = ({ route, navigation }) => {
  const product = route.params.product;
  const { width } = useWindowDimensions();

  const addToCart = () => {
    console.warn('Produit ajouté au panier !');
  };

  return (
    <View>
      <ScrollView>
        <FlatList
          data={product.images}
          renderItem={({ item }) => (
            <Image source={{ uri: item }} style={{ width, aspectRatio: 1 }} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
        />

        <View style={{ padding: 20 }}>
          <Text style={styles.title}>{product.name}</Text>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>

      <Pressable onPress={addToCart} style={styles.button}>
        <Text style={styles.buttonText}>Ajouter au panier</Text>
      </Pressable>

      <Pressable
        onPress={() => navigation.navigate('Cart')}
        style={[styles.button, { bottom: 100, backgroundColor: '#333' }]}
      >
        <Text style={styles.buttonText}>Voir le panier</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 34, fontWeight: 'bold', marginVertical: 10 },
  price: { fontWeight: '500', fontSize: 16, letterSpacing: 1.5 },
  description: { marginVertical: 10, fontSize: 18, lineHeight: 30, fontWeight: '300' },
  button: {
    position: 'absolute',
    backgroundColor: 'black',
    bottom: 30,
    width: '90%',
    alignSelf: 'center',
    padding: 20,
    borderRadius: 100,
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontWeight: '500', fontSize: 16 },
});

export default ProductDetailsScreen;