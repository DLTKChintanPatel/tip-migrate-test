// LINT_TAG DF7639234BBD6C7BE7048B1C1CBC216C21C6C2192C3BFA69F32346A1CA81E7D0
'use strict';

class dmCategoryFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmCategoryFormViewService( dataService );
    }
}

dmCategoryFormViewService.factory.$inject = [ 'dataService' ];
export default dmCategoryFormViewService;
