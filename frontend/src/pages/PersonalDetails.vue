<template>
  <q-page padding>
    <div class="row q-col-gutter-lg justify-center">
      <div class="col-12 col-md-8">
        <q-card class="my-card">
          <q-card-section class="bg-primary text-white">
            <div class="text-h6">Personal Details</div>
            <div class="text-subtitle2">Manage your profile information</div>
          </q-card-section>

          <q-card-section class="q-pa-lg">
            <q-form @submit="onSubmit" class="q-gutter-md">
              <div class="row q-col-gutter-md">
                <div class="col-12 col-sm-6">
                  <q-input
                    filled
                    v-model="form.firstName"
                    label="First Name"
                    lazy-rules
                    :rules="[ val => val && val.length > 0 || 'Please type your first name']"
                  />
                </div>
                <div class="col-12 col-sm-6">
                  <q-input
                    filled
                    v-model="form.lastName"
                    label="Last Name"
                    lazy-rules
                    :rules="[ val => val && val.length > 0 || 'Please type your last name']"
                  />
                </div>
              </div>

              <q-input
                filled
                v-model="form.email"
                label="Email"
                type="email"
                lazy-rules
                :rules="[ val => val && val.length > 0 || 'Please type your email']"
              />

              <q-input
                filled
                v-model="form.phone"
                label="Phone Number"
                mask="(###) ### - ####"
                hint="Format: (###) ### - ####"
              />

              <div class="row q-col-gutter-md">
                <div class="col-12 col-sm-8">
                  <q-input filled v-model="form.address" label="Address" />
                </div>
                <div class="col-12 col-sm-4">
                  <q-input filled v-model="form.city" label="City" />
                </div>
              </div>

              <q-input
                filled
                v-model="form.bio"
                type="textarea"
                label="Bio"
                hint="Tell us a little about yourself"
              />

              <div class="row justify-end q-mt-lg">
                <q-btn label="Save Changes" type="submit" color="primary" icon="save" />
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-md-4">
        <q-card class="my-card q-mb-md">
          <q-card-section class="flex flex-center column">
            <q-avatar size="100px" font-size="52px" color="teal" text-color="white" icon="person" class="q-mb-md" />
            <div class="text-h6">{{ form.firstName }} {{ form.lastName }}</div>
            <div class="text-caption text-grey">{{ form.email }}</div>
          </q-card-section>
        </q-card>

        <q-card class="my-card bg-primary text-white">
           <q-card-section>
            <div class="text-h6">Profile Stats</div>
           </q-card-section>
           <q-card-section>
             <div class="row text-center">
               <div class="col">
                 <div class="text-h4 text-weight-bold">85%</div>
                 <div class="text-caption">Complete</div>
               </div>
               <div class="col">
                 <div class="text-h4 text-weight-bold">12</div>
                 <div class="text-caption">Expenses</div>
               </div>
             </div>
           </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import { usePersonalStore } from 'stores/personal'

const $q = useQuasar()
const personalStore = usePersonalStore()

const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  bio: ''
})

onMounted(() => {
  // Load data from store
  form.value = { ...personalStore.details }
})

function onSubmit () {
  personalStore.updateDetails(form.value)
  $q.notify({
    color: 'positive',
    textColor: 'white',
    icon: 'check_circle',
    message: 'Profile Updated Successfully'
  })
}

defineOptions({
  name: 'PersonalDetails'
})
</script>
