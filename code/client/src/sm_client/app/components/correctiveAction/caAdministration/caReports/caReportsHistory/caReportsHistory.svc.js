// LINT_TAG EDC43D7F3E4C03432B8EED59F7543056784F0AB44D61F28B82084DD63732BB52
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
