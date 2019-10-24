// LINT_TAG 9ACA897EB5A84EFFF3DDD5160A438342B79A0BF607F7A9F10AC7718CA26C8237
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
