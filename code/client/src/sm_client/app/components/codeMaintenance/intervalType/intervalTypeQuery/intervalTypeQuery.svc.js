// LINT_TAG 515A6AC54101FDE3156686CDF55D539BF9749A899822D122B67104CF664C1CFA
'use strict';

class intervalTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new intervalTypeQueryService( dataService );
    }
}

intervalTypeQueryService.factory.$inject = [ 'dataService' ];
export default intervalTypeQueryService;
