<script setup>
import { computed, nextTick, ref } from 'vue'

const props = defineProps({ listings: { type: Array, required: true } })
const search = ref('')
const sortOrder = ref('newest')
const selected = ref(null)
const detailDialog = ref(null)
const closeButton = ref(null)

const visibleListings = computed(() => {
  const term = search.value.trim().toLocaleLowerCase()
  const matches = props.listings.filter((listing) =>
    `${listing.title}\n${listing.description}\n${listing.price}`.toLocaleLowerCase().includes(term),
  )
  const direction = sortOrder.value === 'newest' ? -1 : 1

  return matches.toSorted((a, b) => direction * (Date.parse(a.date) - Date.parse(b.date)))
})

function formatDate(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

async function openDetails(listing) {
  selected.value = listing
  await nextTick()
  if (!detailDialog.value?.open) detailDialog.value?.showModal()
  closeButton.value?.focus()
}

function closeDetails() {
  detailDialog.value?.close()
}

function closeOnBackdrop(event) {
  if (event.target === detailDialog.value) closeDetails()
}
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <a class="wordmark" href="#main">
        <span class="wordmark__symbol" aria-hidden="true"><span></span></span>
        <span>Apartment index</span>
      </a>
      <span class="site-header__note">Listings, clearly presented</span>
    </header>

    <main id="main" class="page-content">
      <section class="intro" aria-labelledby="page-title">
        <div>
          <h1 id="page-title">Apartment listings</h1>
          <p>Search the available listings, then open one to read the full details.</p>
        </div>
        <p class="intro__count" aria-live="polite">
          <strong>{{ visibleListings.length }}</strong>
          <span>{{ visibleListings.length === 1 ? 'listing' : 'listings' }}</span>
        </p>
      </section>

      <section class="browse" aria-label="Browse apartment listings">
        <div class="controls">
          <div class="search-field">
            <label for="listing-search">Search listings</label>
            <input
              id="listing-search"
              v-model="search"
              type="search"
              placeholder="Try a title, detail or price"
              autocomplete="off"
            />
          </div>
          <div class="sort-field">
            <label for="listing-sort">Sort by date</label>
            <select id="listing-sort" v-model="sortOrder">
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </div>

        <div v-if="visibleListings.length" class="listing-grid">
          <article v-for="(listing, index) in visibleListings" :key="listing.url || listing.title" class="listing-card">
            <div class="listing-card__image">
              <img
                v-if="listing.image_url"
                :src="listing.image_url"
                :alt="`Photo for ${listing.title}`"
                :loading="index === 0 ? 'eager' : 'lazy'"
                :fetchpriority="index === 0 ? 'high' : 'auto'"
              />
              <span v-else class="image-placeholder" aria-hidden="true">No photo provided</span>
            </div>
            <div class="listing-card__body">
              <div class="listing-card__topline">
                <h2>
                  <a
                    v-if="listing.url"
                    class="listing-card__title-link"
                    :href="listing.url"
                    target="_blank"
                    rel="noopener noreferrer"
                  >{{ listing.title }}</a>
                  <span v-else>{{ listing.title }}</span>
                </h2>
                <span class="listing-card__date">{{ formatDate(listing.date) }}</span>
              </div>
              <p class="listing-card__price">{{ listing.price || 'Price not listed' }}</p>
              <p class="listing-card__description" dir="auto">
                {{ listing.description || 'No description provided.' }}
              </p>
              <button class="listing-card__action" type="button" @click="openDetails(listing)">
                View full details
              </button>
            </div>
          </article>
        </div>
        <p v-else class="empty-state">
          No listings match “{{ search }}”. Try a different search.
        </p>
      </section>
    </main>

    <footer class="site-footer">
      <span>Apartment index</span>
      <span>Listing details are shown as provided.</span>
    </footer>

    <dialog
      ref="detailDialog"
      class="detail-dialog"
      aria-labelledby="detail-title"
      @click="closeOnBackdrop"
      @close="selected = null"
    >
      <article v-if="selected" class="detail">
        <div v-if="selected.image_url" class="detail__image">
          <img :src="selected.image_url" :alt="`Photo for ${selected.title}`" />
        </div>
        <div class="detail__content">
          <div class="detail__heading">
            <div>
              <p class="detail__date">Listed {{ formatDate(selected.date) }}</p>
              <h2 id="detail-title">{{ selected.title }}</h2>
            </div>
            <button ref="closeButton" class="close-button" type="button" aria-label="Close details" @click="closeDetails">
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <p class="detail__price">{{ selected.price || 'Price not listed' }}</p>
          <div class="detail__description" dir="auto">
            {{ selected.description || 'No description provided.' }}
          </div>
          <a v-if="selected.url" class="source-link" :href="selected.url" target="_blank" rel="noopener noreferrer">
            Open original listing <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </dialog>
  </div>
</template>
