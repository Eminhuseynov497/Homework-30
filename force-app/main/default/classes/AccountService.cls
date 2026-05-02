public with sharing class AccountService {
    
    @AuraEnabled(cacheable=true)
    public static Account getAccountDetails(Id recordId) {
        return [
            SELECT Name, Industry, AnnualRevenue, Phone
            FROM Account
            WHERE Id = :recordId
            WITH SECURITY_ENFORCED
            LIMIT 1
        ];
    }
}