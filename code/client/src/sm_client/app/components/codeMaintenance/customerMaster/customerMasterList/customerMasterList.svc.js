// LINT_TAG 930675C8C57FCCC7A8E3F34B19566C1DD02695576220488F4952CCA2CE9C68B3
'use strict';

class customerMasterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterListService( dataService );
    }
}

customerMasterListService.factory.$inject = [ 'dataService' ];
export default customerMasterListService;