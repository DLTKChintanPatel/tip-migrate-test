// LINT_TAG BF892BDA9FFCC0B5FE50763076F5D1FD9FC7784AF33C6E5434E29CAD28EC5620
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