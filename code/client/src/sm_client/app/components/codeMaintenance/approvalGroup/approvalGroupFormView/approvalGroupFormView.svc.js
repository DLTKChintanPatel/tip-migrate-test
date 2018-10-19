// LINT_TAG AE5BDAB0B12CCA52B7EE512589DEBB80C691D88882F483F5C720ED9E016CF651
'use strict';

class approvalGroupFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new approvalGroupFormViewService( dataService );
    }
}

approvalGroupFormViewService.factory.$inject = [ 'dataService' ];
export default approvalGroupFormViewService;
