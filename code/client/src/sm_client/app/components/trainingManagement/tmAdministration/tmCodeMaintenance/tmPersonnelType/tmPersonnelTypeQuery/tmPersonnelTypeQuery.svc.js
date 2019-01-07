// LINT_TAG 7FAB59F1D9D7A6084AD66C5BC494B9C8082959B46941E7FCE406E1B99A1CCBA5
'use strict';

class tmPersonnelTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmPersonnelTypeQueryService( dataService );
    }
}

tmPersonnelTypeQueryService.factory.$inject = [ 'dataService' ];
export default tmPersonnelTypeQueryService;