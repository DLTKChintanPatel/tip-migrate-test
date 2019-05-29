// LINT_TAG B6D076ECCE8E795E705A8EC01ED133EACCDED76588566B9E271C1C4684158CFA
'use strict';

class productGroupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new productGroupListService( dataService );
    }
}

productGroupListService.factory.$inject = [ 'dataService' ];
export default productGroupListService;
