import { ref, onMounted, onBeforeUnmount } from 'vue'

// Live clock in a given time zone, e.g. "11:14:05"
export function useClock(timeZone) {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
  const time = ref(fmt.format(new Date()))
  let timer
  onMounted(() => {
    timer = setInterval(() => (time.value = fmt.format(new Date())), 1000)
  })
  onBeforeUnmount(() => clearInterval(timer))
  return time
}
