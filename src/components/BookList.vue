<template>
  <div class="col-md-7 col-lg-6">
    <!-- 查询条件说明和刷新按钮 -->
    <div class="d-flex justify-content-between align-items-center mb-2">
      <h5 class="m-0">Query: isbn &gt; 1000 (orderBy isbn asc, limit 10)</h5>
      <button class="btn btn-outline-secondary btn-sm" @click="load" :disabled="loading">
        {{ loading ? 'Loading…' : 'Reload' }}
      </button>
    </div>

    <ul class="list-group">
      <li v-for="r in rows" :key="r.id" class="list-group-item d-flex align-items-center gap-2">
        <strong class="me-2">{{ r.isbn }}</strong>
        <input
          class="form-control form-control-sm"
          v-model.trim="r._editName"
          :placeholder="r.name || 'Untitled'"
          style="max-width: 320px;"
        />
        <button class="btn btn-sm btn-primary" @click="rename(r)" :disabled="r._saving">
          {{ r._saving === 'rename' ? 'Saving…' : 'Update' }}
        </button>
        <button class="btn btn-sm btn-outline-danger" @click="remove(r)" :disabled="r._saving">
          {{ r._saving === 'remove' ? 'Removing…' : 'Delete' }}
        </button>
        <span class="ms-auto text-muted" v-if="r.createdAt?._seconds">
          {{ new Date(r.createdAt._seconds * 1000).toLocaleString() }}
        </span>
      </li>

      <li v-if="!rows.length" class="list-group-item text-muted">No results</li>
    </ul>

    <p class="mt-2 small text-muted">
      * 以上列表来自 Firestore 查询：where(isbn &gt; 1000) + orderBy(isbn, asc) + limit(10)
    </p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { db } from '../firebase/init'
import {
  collection, getDocs, query, where, orderBy, limit,
  doc, updateDoc, deleteDoc
} from 'firebase/firestore'

const rows = ref([])
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    const q = query(
      collection(db, 'books'),
      where('isbn', '>', 1000),
      orderBy('isbn', 'asc'),
      limit(10),
    )
    const snap = await getDocs(q)
    rows.value = snap.docs.map(d => {
      const data = d.data()
      return {
        id: d.id,
        ...data,
        _editName: data.name || '',
        _saving: false,
      }
    })
  } finally {
    loading.value = false
  }
}

async function rename(r) {
  if (!r._editName) return
  r._saving = 'rename'
  try {
    await updateDoc(doc(db, 'books', r.id), { name: r._editName })
  } finally {
    r._saving = false
    await load()
  }
}

async function remove(r) {
  if (!confirm(`Delete "${r.name || r._editName || r.id}"?`)) return
  r._saving = 'remove'
  try {
    await deleteDoc(doc(db, 'books', r.id))
  } finally {
    r._saving = false
    await load()
  }
}

onMounted(load)
</script>
