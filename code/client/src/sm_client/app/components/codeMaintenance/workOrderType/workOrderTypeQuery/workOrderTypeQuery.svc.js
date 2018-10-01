// LINT_TAG 1AF3D5739C158453F63438FC36D736C75F9DC2418F48D64817367639D2B1F8BB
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