// LINT_TAG 7D69143F3450D49B619BCA911DFC7156D794170CD6BF5F4654E15312CF43AE5D
'use strict';

class ReorderPointService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ReorderPointService(dataService);
    }
}

ReorderPointService.factory.$inject = [ 'dataService' ];

export default ReorderPointService;