// LINT_TAG CF393E843261AAB16F4D8C82A0887E2FC890C5A7B1F3EE906D8D7FA5D69D3EA1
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
