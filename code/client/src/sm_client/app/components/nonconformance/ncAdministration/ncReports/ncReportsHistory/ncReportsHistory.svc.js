// LINT_TAG 7B1A2FF5F441967984BC23933460D3B1D0818A60C4C9CDD952B3D7FE029A44FE

'use strict';

class ncReportsHistoryService {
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
        return new ncReportsHistoryService(dataService);
    }
}

ncReportsHistoryService.factory.$inject = [ 'dataService' ];
export default ncReportsHistoryService;