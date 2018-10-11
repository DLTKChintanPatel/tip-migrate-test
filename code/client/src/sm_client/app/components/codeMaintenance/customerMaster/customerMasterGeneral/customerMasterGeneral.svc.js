// LINT_TAG BF1969E74C7550BFD44282DD75C617B07E078BBD92452C2160E207E190910A40
'use strict';

class customerMasterGeneralService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterGeneralService( dataService );
    }
}

customerMasterGeneralService.factory.$inject = [ 'dataService' ];
export default customerMasterGeneralService;
