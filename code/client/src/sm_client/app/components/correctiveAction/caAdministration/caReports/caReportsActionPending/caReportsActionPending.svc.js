// LINT_TAG A7F541088711F25BF09231D6C5AB272B60A5C7BEB459AE7B0D10D345C6778364
'use strict';

class caReportsActionPendingService {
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
        return new caReportsActionPendingService(dataService);
    }
}

caReportsActionPendingService.factory.$inject = [ 'dataService' ];
export default caReportsActionPendingService;
