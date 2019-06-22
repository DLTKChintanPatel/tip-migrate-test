// LINT_TAG C5C8D6F29824F03FB915761EBEC2E0C657902B3B057FF0D47A9738EEF78C1415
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
