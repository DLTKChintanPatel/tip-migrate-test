// LINT_TAG D18F84C5B32FE184B3998ECC12D678D4E1851D6A8CFD626A095181C9F5149584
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
