// LINT_TAG A25CE9C21DD29FBA09F2B2A2FB7598661F449F396BD5C287DDF04C7F42936FAB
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