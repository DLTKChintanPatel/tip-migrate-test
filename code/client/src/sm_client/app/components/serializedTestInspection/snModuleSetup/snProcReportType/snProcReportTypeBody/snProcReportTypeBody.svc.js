// LINT_TAG 3D3EFFEC959D9736B816AD36FCE9F6625B3CABC1E9FCBFF5B2BA97CEF80C8686
'use strict';

class snProcReportTypeBodyService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new snProcReportTypeBodyService( dataService );
    }
}

snProcReportTypeBodyService.factory.$inject = [ 'dataService' ];
export default snProcReportTypeBodyService;
