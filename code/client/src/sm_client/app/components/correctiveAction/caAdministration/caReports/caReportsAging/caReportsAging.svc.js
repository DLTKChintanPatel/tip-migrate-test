// LINT_TAG 59797B77AC494A879095B49306B938E5969BEAAF7B4BCD93E7267DDC671647F3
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
