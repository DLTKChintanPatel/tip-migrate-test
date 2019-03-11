// LINT_TAG 2B746D06EC7780B121BEEA81C8E99B7C6D9E4A9C57CA3BB17998779A9C4AB076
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
