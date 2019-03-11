// LINT_TAG 52ED5F9A571F819E77D82A2F5D6F3AAAF1363B8722B45B77CB17B942B78BB733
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
