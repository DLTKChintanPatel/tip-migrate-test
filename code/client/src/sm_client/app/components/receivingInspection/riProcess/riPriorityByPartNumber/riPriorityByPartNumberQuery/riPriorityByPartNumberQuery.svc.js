// LINT_TAG A3F71CB979076F228D4250E0CBD96061C1860221D8C80D2476257EAB43F12EE6
'use strict';

class RiPriorityByPartNumberQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiPriorityList(params) {
        return this.dataService.getRiPriorityList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiPriorityByPartNumberQueryService( dataService );
    }
}

RiPriorityByPartNumberQueryService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPartNumberQueryService;