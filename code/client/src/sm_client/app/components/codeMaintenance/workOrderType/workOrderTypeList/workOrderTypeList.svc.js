// LINT_TAG 36569984AC94545996FAF88DF9F9E425488E7B6A5B506FA00B24FE91487F6BD2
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