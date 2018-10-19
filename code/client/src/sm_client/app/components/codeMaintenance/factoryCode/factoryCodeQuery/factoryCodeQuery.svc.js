// LINT_TAG 7D63816922741E8839F3ED7405AA196C11AB084787C721AEB37A14C761B9DA51
'use strict';

class factoryCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new factoryCodeQueryService( dataService );
    }
}

factoryCodeQueryService.factory.$inject = [ 'dataService' ];
export default factoryCodeQueryService;
