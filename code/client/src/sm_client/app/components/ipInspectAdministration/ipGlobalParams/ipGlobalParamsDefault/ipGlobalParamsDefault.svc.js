// LINT_TAG 209D78322F01880B9C07BFE5782AD4BB2E2C0C219E15E5072DC076D449FC2E91
'use strict';

class ipGlobalParamsDefaultService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getAqlSampleList(request){
        return this.dataService.getAqlSampleList(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new ipGlobalParamsDefaultService( dataService );
    }
}

ipGlobalParamsDefaultService.factory.$inject = [ 'dataService' ];
export default ipGlobalParamsDefaultService;
