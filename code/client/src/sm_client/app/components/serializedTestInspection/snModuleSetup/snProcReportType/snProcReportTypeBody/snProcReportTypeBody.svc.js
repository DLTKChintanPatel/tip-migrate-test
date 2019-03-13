// LINT_TAG 667DC45D6D1539333B6C7EAA3470988C8CBB0749AB8BC771E71746CF9BD9C2FB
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
