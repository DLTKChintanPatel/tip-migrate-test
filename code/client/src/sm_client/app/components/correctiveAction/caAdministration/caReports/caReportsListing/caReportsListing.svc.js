// LINT_TAG FF800E9CA973EEE1C565192D5A3506DD03ADFCF57AC3FC7332D077C2FB55CB3B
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
