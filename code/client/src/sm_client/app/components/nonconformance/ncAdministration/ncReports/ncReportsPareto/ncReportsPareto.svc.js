// LINT_TAG D8AF47BFA5355AABAC05E2DFCAC6AFCC96F3A81C7BC05DCDADC21D483EA8F351
'use strict';

class ncReportsParetoService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getNcTypeList ( modLinkFrom, typeSrClass ) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "modLinkFrom":  modLinkFrom,
            "typeSrClass":  typeSrClass ? typeSrClass : "",
        };
        return this.dataService.getNcTypeList( request ).then( result => result.data );
    }

    static factory (dataService) {
        return new ncReportsParetoService(dataService);
    }
}

ncReportsParetoService.factory.$inject = ['dataService'];
export default ncReportsParetoService;