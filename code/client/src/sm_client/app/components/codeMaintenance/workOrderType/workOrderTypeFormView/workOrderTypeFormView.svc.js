// LINT_TAG FE93112215C9D2278AB64F399B50E3C9B6103CBD687871EA9B9C9D4C9EE2A638
'use strict';

class workOrderTypeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new workOrderTypeFormViewService( dataService );
    }
}

workOrderTypeFormViewService.factory.$inject = [ 'dataService' ];
export default workOrderTypeFormViewService;
