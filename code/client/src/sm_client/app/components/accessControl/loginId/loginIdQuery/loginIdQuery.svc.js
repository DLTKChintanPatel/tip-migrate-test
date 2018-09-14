// LINT_TAG 6FF22E3EE222794D9DEE41D44443F1887EDFCAEEFD2E7969E19D5D8D0BC3E050
'use strict';

class loginIdQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSpecificInstructionQueryResult(params) {
        return this.dataService.getLoginIdQueryResult(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new loginIdQueryService( dataService );
    }
}

loginIdQueryService.factory.$inject = [ 'dataService' ];
export default loginIdQueryService;
