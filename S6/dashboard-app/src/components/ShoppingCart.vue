<template>
    <div>
        <h2>Carinho</h2>
        <p>Total de itens: {{ cartItemCout }}</p>

        <button @click="addProduct">Adicionar Produto</button>
    </div>
</template>

<script>
export default {
    computed: {
        cartItemCout() {
            return this.$store.getters.cartItemCout;
        }
    },
    methods: {
        addProduct() {
            const product = { name: "Produto Exemplo" };
            this.$store.dispatch('addToCart', product);
        }
    }
};
</script>