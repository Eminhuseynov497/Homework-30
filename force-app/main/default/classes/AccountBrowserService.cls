public with sharing class AccountBrowserService {

    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts(Integer limitSize, Integer offsetSize) {
        return [
            SELECT Name, Industry, AnnualRevenue
            FROM Account
            WITH SECURITY_ENFORCED
            ORDER BY Name
            LIMIT :limitSize
            OFFSET :offsetSize
        ];
    }
}