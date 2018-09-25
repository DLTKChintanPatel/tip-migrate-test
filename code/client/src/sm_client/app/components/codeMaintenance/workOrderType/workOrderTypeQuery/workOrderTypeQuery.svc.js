// LINT_TAG B1613B02048E1BE062D9AA47C3B6FF54AFCB214967C20D3676C252F524AD550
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