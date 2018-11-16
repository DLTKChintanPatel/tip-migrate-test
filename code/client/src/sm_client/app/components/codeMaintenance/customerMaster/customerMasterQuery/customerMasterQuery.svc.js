// LINT_TAG 20A0D8B3A74E606D76F28C338E394759D244454FCF6624BEFE24ECED54FD60B1
'use strict';

class customerMasterQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterQueryService( dataService );
    }
}

customerMasterQueryService.factory.$inject = [ 'dataService' ];
export default customerMasterQueryService;