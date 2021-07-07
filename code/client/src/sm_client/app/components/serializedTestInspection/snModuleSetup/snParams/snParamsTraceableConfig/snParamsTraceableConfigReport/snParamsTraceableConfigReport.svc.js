// LINT_TAG 921ED6B29538E1AC03232D218DB63E5EE69C776607D1527D57405ABE6AAD60D
'use strict';

class snParamsTraceableConfigReportService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new snParamsTraceableConfigReportService( dataService );
    }
}

snParamsTraceableConfigReportService.factory.$inject = [ 'dataService' ];
export default snParamsTraceableConfigReportService;
