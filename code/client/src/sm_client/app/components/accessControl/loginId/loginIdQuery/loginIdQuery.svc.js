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
