import { LightningElement } from 'lwc';

export default class TimerWidget extends LightningElement {
    counter = 0;
    intervalId;

    connectedCallback() {
        // ✅ Start interval when component is inserted into DOM
        this.intervalId = setInterval(() => {
            this.counter++;
            console.log('Counter:', this.counter);
        }, 1000);
    }

    disconnectedCallback() {
        // ✅ IMPORTANT: clear interval to prevent memory leak
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
}