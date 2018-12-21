// LINT_TAG C0D3BCF3B79B1ED4780E1D803CC5C7E064F2BE5FA2EDA63A489DE8B634FB2F00
'use strict';

class RiPriorityByPoLineNumberQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiPriorityList(params) {
        return this.dataService.getRiPriorityList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiPriorityByPoLineNumberQueryService( dataService );
    }
}

RiPriorityByPoLineNumberQueryService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPoLineNumberQueryService;