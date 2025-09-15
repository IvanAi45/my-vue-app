<template>
  <h1>Sign in</h1>
  <p><input type="text" placeholder="Email" v-model="email" /></p>
  <p><input type="password" placeholder="Password" v-model="password" /></p>
  <p><button @click="signin">Sign in via Firebase</button></p>
</template>

<script setup>
import { ref } from "vue"
import { getAuth, signInWithEmailAndPassword } from "firebase/auth"
import { useRouter } from "vue-router"

const email = ref("")
const password = ref("")
const router = useRouter()
const auth = getAuth()

const signin = () => {
  signInWithEmailAndPassword(getAuth(), email.value, password.value)
    .then((data) => {
      console.log("Firebase Register Successful!")  // 这里可以改成 Signin Successful 更清楚
      router.push("/")  // 登录成功后跳转到首页
      console.log(auth.currentUser) // 查看当前已登录用户
    })
    .catch((error) => {
      console.log(error.code)
    })
}
</script>
