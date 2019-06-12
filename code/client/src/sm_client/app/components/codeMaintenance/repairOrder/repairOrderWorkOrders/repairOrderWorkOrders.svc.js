// LINT_TAG A1A03686EA53C9223B7DF2EF1E99ED6A6647B1C00B7FFA922C64098D2333217A
'use strict';

class repairOrderWorkOrdersService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairOrderWorkOrdersService( dataService );
    }
}

repairOrderWorkOrdersService.factory.$inject = [ 'dataService' ];
export default repairOrderWorkOrdersService;
