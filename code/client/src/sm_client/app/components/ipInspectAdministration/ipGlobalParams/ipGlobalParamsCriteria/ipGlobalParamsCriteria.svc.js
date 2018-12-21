// LINT_TAG 209D78322F01880B9C07BFE5782AD4BB2E2C0C219E15E5072DC076D449FC2E91
'use strict';

class ipGlobalParamsCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ipGlobalParamsCriteriaService( dataService );
    }
}

ipGlobalParamsCriteriaService.factory.$inject = [ 'dataService' ];
export default ipGlobalParamsCriteriaService;
