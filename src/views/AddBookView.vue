<template>
  <div class="container py-4">
    <h2 class="mb-3">Add Book</h2>

    <form @submit.prevent="addBook" class="col-md-6 col-lg-5">
      <div class="mb-3">
        <label class="form-label">ISBN (number)</label>
        <input
          type="number"
          class="form-control"
          v-model.trim="isbn"
          required
          placeholder="e.g. 1234"
        />
      </div>

      <div class="mb-3">
        <label class="form-label">Name</label>
        <input
          type="text"
          class="form-control"
          v-model.trim="name"
          required
          placeholder="e.g. Clean Code"
        />
      </div>

      <button class="btn btn-primary" :disabled="creating">
        {{ creating ? 'Creating…' : 'Add' }}
      </button>

      <span class="ms-3" :class="msgClass">{{ msg }}</span>
    </form>

    <!-- 为了后续 8.5 的截图，把查询列表直接挂在同页 -->
    <hr class="my-4" />
    <BookList />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { db } from '../firebase/init'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import BookList from '../components/BookList.vue'

const isbn = ref('')
const name = ref('')
const creating = ref(false)
const msg = ref('')

const msgClass = computed(() =>
  msg.value.startsWith('Added') ? 'text-success' : 'text-danger'
)

async function addBook() {
  // 双重校验（HTML required 已经挡一次，这里再挡一次）
  if (!isbn.value || !name.value) {
    msg.value = 'Please fill both fields.'
    return
  }
  // 确保存 number
  const isbnNum = Number(isbn.value)
  if (Number.isNaN(isbnNum)) {
    msg.value = 'ISBN must be a number.'
    return
  }

  creating.value = true
  msg.value = ''
  try {
    await addDoc(collection(db, 'books'), {
      isbn: isbnNum,                 // ← 要求：以 number 存储
      name: name.value,
      createdAt: serverTimestamp(),  // 方便你在控制台看到时间
    })
    msg.value = 'Added! Check Firestore console.'
    isbn.value = ''
    name.value = ''
  } catch (e) {
    msg.value = e?.message || String(e)
  } finally {
    creating.value = false
  }
}
</script>
