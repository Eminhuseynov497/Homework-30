import { LightningElement } from 'lwc';
import getAccounts from '@salesforce/apex/AccountBrowserService.getAccounts';

export default class AccountBrowser extends LightningElement {

    accounts = [];
    filteredAccounts = [];
    error;
    isLoading = false;

    limitSize = 20;
    offsetSize = 0;

    selectedIndustry = '';

    columns = [
        { label: 'Name', fieldName: 'Name' },
        { label: 'Industry', fieldName: 'Industry' },
        { label: 'Revenue', fieldName: 'AnnualRevenue', type: 'currency' }
    ];

    // Load initial data
    connectedCallback() {
        this.loadAccounts();
    }

    loadAccounts() {
        this.isLoading = true;

        getAccounts({
            limitSize: this.limitSize,
            offsetSize: this.offsetSize
        })
            .then(result => {
                this.accounts = [...this.accounts, ...result];
                this.applyFilter();
                this.offsetSize += this.limitSize;
                this.error = undefined;
            })
            .catch(err => {
                this.error = 'Error loading accounts';
                console.error(err);
            })
            .finally(() => {
                this.isLoading = false;
            });
    }

    handleLoadMore() {
        this.loadAccounts();
    }

    handleFilterChange(event) {
        this.selectedIndustry = event.target.value;
        this.applyFilter();
    }

    applyFilter() {
        if (!this.selectedIndustry) {
            this.filteredAccounts = this.accounts;
        } else {
            this.filteredAccounts = this.accounts.filter(
                acc => acc.Industry === this.selectedIndustry
            );
        }
    }

    // Dynamically build dropdown options
    get industryOptions() {
        const industries = [...new Set(this.accounts.map(acc => acc.Industry))];

        return [
            { label: 'All', value: '' },
            ...industries.map(ind => ({
                label: ind,
                value: ind
            }))
        ];
    }
}