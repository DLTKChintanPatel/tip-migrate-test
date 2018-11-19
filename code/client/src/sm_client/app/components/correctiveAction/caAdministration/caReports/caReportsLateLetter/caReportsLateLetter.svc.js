// LINT_TAG DFBD04A5550D1180C7DEC8EC314FD34330D744B1A62AF746C79F234DF41094BD
'use strict';

class caReportsLateLetterService {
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
        return new caReportsLateLetterService(dataService);
    }
}

caReportsLateLetterService.factory.$inject = ['dataService'];
export default caReportsLateLetterService;
