<template>
  <q-page padding>
    <div class="row q-col-gutter-lg">
      <div class="col-12 col-md-4">
        <q-card class="bg-primary text-white">
          <q-card-section>
            <div class="text-h6">Total Expenses</div>
            <div class="text-h3 text-weight-bold">${{ expensesStore.totalExpenses }}</div>
          </q-card-section>
        </q-card>

        <q-card class="q-mt-md">
           <q-card-section>
             <div class="text-h6 q-mb-md">Add New Expense</div>
             <q-form @submit="onSubmit" class="q-gutter-md">
               <q-input filled v-model="form.title" label="Title" :rules="[val => !!val || 'Required']" />
               <q-input filled v-model.number="form.amount" type="number" label="Amount" prefix="$" :rules="[val => val > 0 || 'Must be positive']" />
               <q-input filled v-model="form.date" type="date" label="Date" stack-label :rules="[val => !!val || 'Required']" />
               <q-select filled v-model="form.category" :options="categories" label="Category" :rules="[val => !!val || 'Required']" />
               <q-btn label="Add Expense" type="submit" color="secondary" class="full-width" icon="add" />
             </q-form>
           </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-md-8">
        <q-card>
          <q-card-section class="row items-center">
            <div class="text-h6">Expense History</div>
            <q-space />
            <q-input borderless dense debounce="300" v-model="filter" placeholder="Search">
              <template v-slot:append>
                <q-icon name="search" />
              </template>
            </q-input>
          </q-card-section>

          <q-table
            flat
            bordered
            :rows="expenses"
            :columns="columns"
            row-key="id"
            :filter="filter"
          >
            <template v-slot:body-cell-amount="props">
              <q-td :props="props" class="text-weight-bold text-negative">
                ${{ props.value }}
              </q-td>
            </template>
            <template v-slot:body-cell-actions="props">
              <q-td :props="props">
                <q-btn flat round color="negative" icon="delete" size="sm" @click="confirmDelete(props.row.id)" />
              </q-td>
            </template>
          </q-table>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import { useInternalExpensesStore } from 'stores/expenses'

const $q = useQuasar()
const expensesStore = useInternalExpensesStore()

const filter = ref('')
const categories = ['Food', 'Utilities', 'Entertainment', 'Transport', 'Health', 'Other']

const form = ref({
  title: '',
  amount: null,
  date: new Date().toISOString().split('T')[0],
  category: 'Food'
})

const columns = [
  { name: 'date', align: 'left', label: 'Date', field: 'date', sortable: true },
  { name: 'title', align: 'left', label: 'Description', field: 'title', sortable: true },
  { name: 'category', align: 'left', label: 'Category', field: 'category', sortable: true },
  { name: 'amount', label: 'Amount', field: 'amount', sortable: true }, // Format handled in template
  { name: 'actions', label: 'Actions', field: 'actions' }
]

function onSubmit () {
  expensesStore.addExpense(form.value)
  $q.notify({
    color: 'positive',
    message: 'Expense added successfully'
  })
  // Reset form but keep date
  form.value.title = ''
  form.value.amount = null
}

function confirmDelete (id) {
  $q.dialog({
    title: 'Confirm',
    message: 'Are you sure you want to delete this expense?',
    cancel: true,
    persistent: true
  }).onOk(() => {
    expensesStore.removeExpense(id)
    $q.notify('Expense deleted')
  })
}

onMounted(() => {
  fetchExpenses()
})

const expenses = ref([])

async function fetchExpenses () {
  expenses.value = await expensesStore.fetchExpenses()
  expenses.value = expensesStore.expenses
}

defineOptions({
  name: 'ExpensesPage'
})
</script>
