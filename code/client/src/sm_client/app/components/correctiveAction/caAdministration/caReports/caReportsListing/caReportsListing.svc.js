// LINT_TAG D99C3EA02DB81BB9935C796F9D0A3DB67EEE250480C30BE1BB86BFD3AB4CE89C
'use strict';

class caReportsListingService {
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
        return new caReportsListingService(dataService);
    }
}

caReportsListingService.factory.$inject = [ 'dataService' ];
export default caReportsListingService;
