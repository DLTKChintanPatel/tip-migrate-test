// LINT_TAG BB65E3F0A0E9FB4A772AEA0B2E4FD44923E19102D4778CA7AA098B6BC1B5D035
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
