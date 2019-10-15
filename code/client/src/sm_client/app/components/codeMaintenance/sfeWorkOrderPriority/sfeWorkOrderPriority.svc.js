// LINT_TAG B3DE1B2505B5E505AAFE100978419D5134FCF2A636458E41F0265F0AF1B1D6BB
'use strict';

class SfeWorkOrderPriorityService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateSfeWorkOrderPriority(params) {
        return this.dataService.saveOrUpdateSfeWorkOrderPriority(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SfeWorkOrderPriorityService(dataService);
    }
}

SfeWorkOrderPriorityService.factory.$inject = [ 'dataService' ];

export default SfeWorkOrderPriorityService;