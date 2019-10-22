// LINT_TAG 24E5D6CCF11BFE9C8E8B816CC43780CA29FCCA2F91578B23CB2EEC847E6EE311
'use strict';

class ncReportsAgingService {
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
        return new ncReportsAgingService(dataService);
    }
}

ncReportsAgingService.factory.$inject = [ 'dataService' ];
export default ncReportsAgingService;