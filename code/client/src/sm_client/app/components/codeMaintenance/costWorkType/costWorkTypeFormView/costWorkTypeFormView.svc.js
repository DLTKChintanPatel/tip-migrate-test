// LINT_TAG 455F1042D1EBF7B39E094D4017AC165D13A51F76E617BB40A2AF255EBE2D1374
'use strict';

class CostWorkTypeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new CostWorkTypeFormViewService( dataService );
    }
}

CostWorkTypeFormViewService.factory.$inject = [ 'dataService' ];
export default CostWorkTypeFormViewService;
