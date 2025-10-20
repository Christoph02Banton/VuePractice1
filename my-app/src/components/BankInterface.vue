<template  > 
  <div>
  <h1 style="color: black">Balance {{ balance.toFixed(2) }} </h1>
  <a-input-number v-model:value="amount" placeholder="Enter amount" style="width: 200px; margin-right: 10px;" /> 
  <a-space size="middle">
  <a-button @click="withdraw" class="black-button">Withdraw</a-button>
  <a-button @click="deposit" class="black-button">Deposit</a-button>
  </a-space>
  </div>
</template>


<style scoped>
.black-button {
    background-color: rgb(62, 6, 6);
    color: white;
}


</style> 

<script lang="ts" >
import { defineComponent } from 'vue';
import { Button, Space, InputNumber} from 'ant-design-vue';
import { ref } from 'vue';


export default defineComponent({
    name: 'BankInterface',
      components: {
      AInputNumber: InputNumber,
      AButton: Button,
      ASpace: Space
  },
    setup() {
        const amount = ref<number>(0);
        const balance = ref<number>(0); // Example initial balance

        function withdraw(){
            if (amount.value !== null && amount.value > 0  && amount.value <= balance.value){ 
                    balance.value -= amount.value;
                    alert("Withdrawal successful: " + balance.value);
                } else {
                    alert("Invalid withdrawal amount");
                }
            }
        function deposit() {
            if (amount.value !== null && amount.value > 0){
                balance.value += amount.value 
                alert("Deposit successful: " + balance.value);
              } else {
                alert("Invalid deposit amount");
              }
        }
            return {
            amount,
            balance,
            withdraw,
            deposit
        };
        }

    });

</script>