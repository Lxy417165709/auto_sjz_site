<template>
  <template v-for="(part, index) in parts" :key="index">
    <strong v-if="part.strong" class="ui-key">{{ part.text }}</strong>
    <template v-else>{{ part.text }}</template>
  </template>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ text: string }>()

const parts = computed(() => {
  const result: { text: string; strong: boolean }[] = []
  const pattern = /「([^」]+)」/g
  let cursor = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(props.text))) {
    if (match.index > cursor) result.push({ text: props.text.slice(cursor, match.index), strong: false })
    result.push({ text: match[0], strong: true })
    cursor = match.index + match[0].length
  }
  if (cursor < props.text.length) result.push({ text: props.text.slice(cursor), strong: false })
  return result
})
</script>

<style scoped>
.ui-key {
  color: #1d4ed8;
  font-weight: 700;
}
</style>
