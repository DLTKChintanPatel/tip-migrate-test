// LINT_TAG 4D27C81A60E29DEC5B6B69A22B480F88CD28714690C9A898FF6E8592B83E7DC6
'use strict';

class RiCriteriaClassificationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new RiCriteriaClassificationFormViewService( dataService );
    }
}

RiCriteriaClassificationFormViewService.factory.$inject = [ 'dataService' ];
export default RiCriteriaClassificationFormViewService;
