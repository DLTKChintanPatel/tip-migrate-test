// LINT_TAG E4F4B8ABDE076E4EF601760354A3F7D4CE9D57ED8756C63C8FDC7E133339410F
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
