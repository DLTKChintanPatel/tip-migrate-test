// LINT_TAG E73322CEC2467BA2D621FE4248228754AA4F06B69C652EBB6B2C23B22C113369
'use strict';

class dmCategoryListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        return new dmCategoryListService( dataService );
    }
}

dmCategoryListService.factory.$inject = [ 'dataService' ];
export default dmCategoryListService;
