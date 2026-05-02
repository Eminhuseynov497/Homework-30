import { LightningElement, track } from 'lwc';

export default class CounterDebug extends LightningElement {
    @track counter = 0;
    @track increment = 1;

    handleIncrementChange(event) {
        // FIX: преобразование строки в число
        this.increment = parseInt(event.target.value, 10) || 0;
    }

    handleAdd() {
        this.counter += this.increment;
    }
}