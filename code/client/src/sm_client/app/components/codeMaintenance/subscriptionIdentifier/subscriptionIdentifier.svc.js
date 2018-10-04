// LINT_TAG 8A2864E917B7ED9F7389F6E9FFD6B948160D27720C54036EBF53033288196792
'use strict';

class SubscriptionIdentifierService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteOrReactivateSubscriptionIdentifierRecord(params) {
        return this.dataService.saveOrUpdateSubscriptionIdentForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SubscriptionIdentifierService(dataService);
    }
}

SubscriptionIdentifierService.factory.$inject = ['dataService'];
export default SubscriptionIdentifierService;
