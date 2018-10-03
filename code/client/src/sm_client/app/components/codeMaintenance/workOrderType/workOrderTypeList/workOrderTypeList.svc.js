// LINT_TAG 46DEF69B8FB37C326CCC7E41909319104EF15EC411D9B652AB4E71AEE9F63ECF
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