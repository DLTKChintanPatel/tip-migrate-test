// LINT_TAG D7A6DE38F68F8C2C7E0D30281C88ACCE1817E786D01147781C1870CB07FEA1B1
'use strict';

class riCommonCriteriaListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new riCommonCriteriaListService( dataService );
    }
}

riCommonCriteriaListService.factory.$inject = [ 'dataService' ];
export default riCommonCriteriaListService;
