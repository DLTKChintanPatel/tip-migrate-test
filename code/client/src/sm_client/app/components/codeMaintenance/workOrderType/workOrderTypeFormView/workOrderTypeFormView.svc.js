// LINT_TAG ACF0FA54C217F6E50D61C4A9308B05CCEEA5A595BDF5666B0D34A00AF95C6BD0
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
