// LINT_TAG 569F436C0CC239E909C125E784CAE311C7B0122F937469599D0E8AC9A545DEB6
'use strict';

class causeCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new causeCodeListService( dataService );
    }
}

causeCodeListService.factory.$inject = [ 'dataService' ];
export default causeCodeListService;