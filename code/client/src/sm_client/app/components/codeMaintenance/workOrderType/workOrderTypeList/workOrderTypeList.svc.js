// LINT_TAG 75718DF247945787287AD563072D5711E773AB64A34C5A6BDC99BC19E7B28995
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