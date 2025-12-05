import React from 'react';
import { FlatList, View, StyleSheet, Text, Pressable } from 'react-native';
import cart from '../data/cart';
import CartListItem from '../components/CartListItem';
const ShoppingCartTotals = () => (
    <View style={styles.totalsContainer}>
        <View style={styles.row}>
            <Text style={styles.text}>Subtotal</Text>
            <Text style={styles.text}>410.00 US$</Text>
        </View>
        <View style={styles.row}>
            <Text style={styles.text}>Delivery</Text>
            <Text style={styles.text}>10.00 US$</Text>
        </View>
        <View style={styles.row}>
            <Text style={[styles.text, styles.total]}>Total</Text>
            <Text style={[styles.text, styles.total]}>420.00 US$</Text>
        </View>
    </View>
)

const ShoppingCart = () => {
    return (
        <View style={styles.container}>
            <FlatList
                data={cart}
                renderItem={({ item }) => <CartListItem cartItem={item} />}
                ListFooterComponent={ShoppingCartTotals}
                contentContainerStyle={styles.listContent}
            />
            <Pressable style={styles.button}>
                <Text style={styles.buttonText}>Checkout</Text>
            </Pressable>
        </View>
    );
};
const styles = StyleSheet.create({
        container: {
                flex: 1,
        },
    totalsContainer: {
        margin: 20,
        padding: 10,
        borderColor: 'gainsboro',
        borderWidth: 1,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 2,
    },  
    text: {
        fontSize: 16,
        color: 'gray',
    },
    total: {
        fontWeight: '500',
        fontSize: 18,
        color: 'black',
    },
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
    buttonText: {
        color: 'white',
        fontWeight: '500',
        fontSize: 16,
    },
})
export default ShoppingCart;
