// LINT_TAG A3D18D3832866003E20BADBB838B1058DCA0AFA30BB963C4E9867EEE867B7696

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