// LINT_TAG 388C3E8AE96FE3904FE2D94EBFF4D194035F33A87B8BDBE705ED9781A54C6441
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