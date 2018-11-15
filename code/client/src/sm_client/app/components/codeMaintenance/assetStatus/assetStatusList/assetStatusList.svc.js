// LINT_TAG B7A6FE3BF28AEEF1F47542EB3AB12102F7049FAF918552872F83A1A6B9D082C0
'use strict';

class factoryCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new factoryCodeListService( dataService );
    }
}

factoryCodeListService.factory.$inject = [ 'dataService' ];
export default factoryCodeListService;
