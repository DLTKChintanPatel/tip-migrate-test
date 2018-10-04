// LINT_TAG 85C7DCA318704148EC76E7EF9DD3F76E185FD1F7EA5F21DFF462A7B9A83F04B9
'use strict';

class workOrderTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new workOrderTypeListService( dataService );
    }
}

workOrderTypeListService.factory.$inject = [ 'dataService' ];
export default workOrderTypeListService;