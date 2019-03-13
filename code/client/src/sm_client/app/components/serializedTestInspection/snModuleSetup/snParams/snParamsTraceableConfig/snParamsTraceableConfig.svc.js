// LINT_TAG 921ED6B29538E1AC03232D218DB63E5EE69C776607D1527D57405ABE6AAD60D
'use strict';

class snParamsTraceableConfigService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new snParamsTraceableConfigService( dataService );
    }
}

snParamsTraceableConfigService.factory.$inject = [ 'dataService' ];
export default snParamsTraceableConfigService;
