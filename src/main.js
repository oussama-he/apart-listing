import { createApp } from 'vue'
import csv from '../apartments.csv?raw'
import App from './App.vue'
import { parseListings } from './listings.js'
import './style.css'

createApp(App, { listings: parseListings(csv) }).mount('#app')
