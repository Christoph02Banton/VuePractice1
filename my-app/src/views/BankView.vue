
<template>
<div class="bank-body">
 <a-space direction="vertical" size="middle">
 <div class="bank-view">
    <a-space size="small" direction="vertical">
    <h1>Banking App</h1>
    <p>Welcome to the banking app. Here you can manage your accounts, view transactions, and more.</p>
    </a-space>
 </div>
  <div class="bank-interface">
    <BankInterface />
  </div>
</a-space>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import BankInterface from '@/components/BankInterface.vue';


export default defineComponent({
    name: 'BankView',
    components: {
        BankInterface
    },

});
</script>

<style scoped>

.bank-body {
    display: flex;
    flex-direction: column;
    height: 50vh;
    background-color: #f0d0d0;
    border-radius: 10px;
    align-items: center;
    justify-content: center;
}
.bank-view {    
    padding: 20px;
    background-color: #b48787;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(234, 201, 201, 0.1);
    display: flex;
    flex-direction: column;
    height: 200px
}
.bank-interface {
    margin-top: 56px;
    padding: 20px;
    background-color: #b78f8f;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>