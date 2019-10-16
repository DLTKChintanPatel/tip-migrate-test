// LINT_TAG 58EFC96D9C6D3CCDEBB6E6F20C94D50AC5CC749DA233E9C746CEE7A4277428D5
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