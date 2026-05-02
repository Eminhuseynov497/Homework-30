import { LightningElement, api } from 'lwc';
import getAccountDetails from '@salesforce/apex/AccountService.getAccountDetails';

export default class LazyAccountDetails extends LightningElement {
    @api recordId;

    account;
    isLoading = false;

    handleLoad() {
        // ✅ If already loaded → use cache (no server call)
        if (this.account) {
            console.log('Using cached data');
            return;
        }

        this.isLoading = true;

        getAccountDetails({ recordId: this.recordId })
            .then(result => {
                this.account = result; // cache data
            })
            .catch(error => {
                console.error('Error loading account', error);
            })
            .finally(() => {
                this.isLoading = false;
            });
    }
}