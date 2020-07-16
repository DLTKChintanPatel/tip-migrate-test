// LINT_TAG AD0D12423DCCC7B1F7E23E2A1CE5143F52007C0BC9740BE77ECA1952B93FFB36
'use strict';

class ChListingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getChListingReport(params) {
        return this.dataService.getChListingReport(params).then( result => result.data );
    }

    checkChIdentification(params) {
        return this.dataService.checkChIdentification(params).then( result => result.data );
    }

    getAllChTypes(params) {
        return this.dataService.getAllChTypeList(params).then( result => result.data );
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChListingService( dataService );
    }
}

ChListingService.factory.$inject = [ 'dataService' ];
export default ChListingService;
