// LINT_TAG 7FA6DF7A636B960BB937BA7C027F5400B0BB06BF01338493D8C3CC4BDE675587
'use strict';

class workOrderTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new workOrderTypeQueryService( dataService );
    }
}

workOrderTypeQueryService.factory.$inject = [ 'dataService' ];
export default workOrderTypeQueryService;