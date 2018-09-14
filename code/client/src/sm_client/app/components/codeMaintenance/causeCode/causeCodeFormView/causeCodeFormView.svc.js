// LINT_TAG E7A04C7ED40CE3DA15BC1B0AB0CD595077A47011ADF67F9CF523E89AAFABA836
'use strict';

class causeCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new causeCodeFormViewService( dataService );
    }
}

causeCodeFormViewService.factory.$inject = [ 'dataService' ];
export default causeCodeFormViewService;