const { createApp, ref } = Vue

const app = createApp({

    setup() {

        const minutes = ref("")
        let intervalStep = 0
        const progress = ref(0)
        const running = ref(false)
        const playing = ref(false)
        let interval = null
        const minutesList = ref([1, 5, 10, 15, 20, 25, 30])
        const audioSource = ref("./sounds/alarm.ogg")
        const audioType = ref("audio/ogg")

        const setAlarm = () => {
            if(minutes.value !== "") {
                running.value = true
                intervalStep = (minutes.value * 60) / 100
                interval = setInterval(() => {
                    if(progress.value < 100) {
                        progress.value++
                    }
                    else {
                        playing.value = true
                        clearInterval(interval)
                    }
                }, intervalStep * 1000)
            }
        }

        const stopAlarm = () => {
            playing.value = false
            intervalStep = 0
            running.value = false
            minutes.value = ""
            progress.value = 0
            clearInterval(interval)
        }

        return {
            minutes, progress, running, playing, minutesList, audioSource, audioType, setAlarm, stopAlarm
        }

    }

})

app.use(PrimeVue.Config, {
    theme: {
        preset: PrimeUIX.Themes.Aura
    }
})

app.component("p-panel", PrimeVue.Panel)
app.component("p-card", PrimeVue.Card)
app.component("p-select", PrimeVue.Select)
app.component("p-button", PrimeVue.Button)
app.component("p-progressbar", PrimeVue.ProgressBar)

app.mount("#app")