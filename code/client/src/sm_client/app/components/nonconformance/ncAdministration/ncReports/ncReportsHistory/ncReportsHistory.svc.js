// LINT_TAG AFC92BD0E40F74FCFF55FC0DE48AEBD5A83C7769140B907A3B489F8E49E4DD6F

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