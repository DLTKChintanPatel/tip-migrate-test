// LINT_TAG 7DFD17225B032D0CDB754F723B0DED8E2C396383AE1843B668346641C0C6A943
'use strict';

class repairOrderQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairOrderQueryService( dataService );
    }
}

repairOrderQueryService.factory.$inject = [ 'dataService' ];
export default repairOrderQueryService;