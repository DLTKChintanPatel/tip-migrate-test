// LINT_TAG 9B247C59B8B39483C22B6E9B1941D581DD260D4EB4CDBCE9D5A15C9A7BF76BF1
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
