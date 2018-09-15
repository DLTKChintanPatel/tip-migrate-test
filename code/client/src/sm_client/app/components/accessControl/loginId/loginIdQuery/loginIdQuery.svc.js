// LINT_TAG 8463F4FC83D7AB9B0AC66F1D69CD7FE2B59B8151D909CC594DC5390869CD0385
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
