// LINT_TAG D1A99DF44C9471EDE2C182BC1B53072E32C8EB798B77BB6E544AD7186B1C80BF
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