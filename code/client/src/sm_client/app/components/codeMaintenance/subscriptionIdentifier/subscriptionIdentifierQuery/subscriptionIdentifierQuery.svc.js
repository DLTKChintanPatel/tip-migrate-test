// LINT_TAG 5418866385727A6A359332FC4251DE866F6A19AD80D22C6DFD83EEBDADDCD550
'use strict';

class SubscriptionIdentifierQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSubscriptionIdentifierList(params) {
        return this.dataService.getSubscriptionIdentsForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SubscriptionIdentifierQueryService(dataService);
    }
}

SubscriptionIdentifierQueryService.factory.$inject = ['dataService'];
export default SubscriptionIdentifierQueryService;
