// LINT_TAG 1F673FEE4AA530CAC6A13E340CAA30099C9EAC382FF36387F8C11715EEA0946B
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
