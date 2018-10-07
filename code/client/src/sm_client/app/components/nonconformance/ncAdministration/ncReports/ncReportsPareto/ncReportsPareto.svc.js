// LINT_TAG 23322637FB9B8BC6E3FE43F7EF09F08D8EBDF03FDF07042DFF2EAB19FC616152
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