<template>
  <div>
    <h2>ចូលប្រើប្រាស់ប្រព័ន្ធ</h2>
    <input v-model="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Password" />
    <button @click="handleLogin">Login</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import api from '../api/api';

const email = ref('');
const password = ref('');

const handleLogin = async () => {
  try {
    const response = await api.post('/login', {
      email: email.value,
      password: password.value
    });
    
    // រក្សាទុក Token ក្នុង localStorage
    const token = response.data.token;
    localStorage.setItem('token', token);
    
    alert('ចូលប្រើប្រាស់បានជោគជ័យ!');
  } catch (error) {
    alert('ការចូលប្រើប្រាស់បរាជ័យ!');
  }
};
</script>