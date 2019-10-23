// LINT_TAG C7F0852020A3366672D3D95E402A05D9CAAAFF5C5F21D71C210F0E508B6899B9
'use strict';

class caReportsAgingService {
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
        return new caReportsAgingService(dataService);
    }
}

caReportsAgingService.factory.$inject = [ 'dataService' ];
export default caReportsAgingService;
