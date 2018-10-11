// LINT_TAG 5F314C14D8C55D1D64F7715B71DC3D8DFFFBF852C564BF3795A59249E0CCBC6D
'use strict';

class customerMasterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterListService( dataService );
    }
}

customerMasterListService.factory.$inject = [ 'dataService' ];
export default customerMasterListService;