// LINT_TAG C7922C0640CB539295E0DA82B707C38139E4F10BBA34A6CB29219ED34787EC29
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