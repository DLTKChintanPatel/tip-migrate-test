// LINT_TAG B68839CA157E24707EC3C376FE7FC6AC0FDFD85158C2568051D0DFBF81982A43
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
