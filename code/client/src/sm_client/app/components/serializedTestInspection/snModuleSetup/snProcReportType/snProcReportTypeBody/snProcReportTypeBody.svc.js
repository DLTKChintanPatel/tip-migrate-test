// LINT_TAG DF1AD397F84904962DA454BA385A95674908DD2032900D65A6BFA75A8F068D8E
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
