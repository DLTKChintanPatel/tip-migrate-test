// LINT_TAG 8393B27780313A33419905563D7487DDF110DFEB3C1C58AB0F621B0250CF38D4
'use strict';

class itemMasterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new itemMasterListService( dataService );
    }
}

itemMasterListService.factory.$inject = [ 'dataService' ];
export default itemMasterListService;
