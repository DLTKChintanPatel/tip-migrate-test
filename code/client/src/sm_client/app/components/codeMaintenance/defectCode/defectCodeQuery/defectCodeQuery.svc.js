// LINT_TAG 3F029FD38C7114B2ED5BACE94FEEFD954891A5EE6E28D5E312E53A718D629D77
'use strict';

class defectCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeQueryService( dataService );
    }
}

defectCodeQueryService.factory.$inject = [ 'dataService' ];
export default defectCodeQueryService;