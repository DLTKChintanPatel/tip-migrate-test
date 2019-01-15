// LINT_TAG ED16B62636EDC3369D521979AA6B414AC276FAF201E7532E5EF261BB96F3CD2D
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
