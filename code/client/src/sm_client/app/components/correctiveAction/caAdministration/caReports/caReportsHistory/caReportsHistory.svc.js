// LINT_TAG 51C8C4DAADBD2DCAA66599486490B6351D90F10CC6C65082E74FD03263E13B6B
'use strict';

class caReportsHistoryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCaTypeCurrentList () {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getCaTypeCurrentList( request ).then( result => result.data );
    }

    static factory (dataService) {
        return new caReportsHistoryService(dataService);
    }
}

caReportsHistoryService.factory.$inject = [ 'dataService' ];
export default caReportsHistoryService;
