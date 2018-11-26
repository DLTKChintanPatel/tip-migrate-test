// LINT_TAG 100F47A8D2F8D0F6A21809F9EDE30404055635E1309709B56068F6E7F439E30B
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
