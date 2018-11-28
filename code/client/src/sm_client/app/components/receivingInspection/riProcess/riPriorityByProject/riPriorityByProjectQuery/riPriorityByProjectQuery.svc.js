// LINT_TAG 2AA386DE423BBCAA80335953541EA9293D79D0441BC2E9E3CC6F92CAC010DAA0
'use strict';

class RiPriorityByProjectQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiPriorityList(params) {
        return this.dataService.getRiPriorityList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiPriorityByProjectQueryService( dataService );
    }
}

RiPriorityByProjectQueryService.factory.$inject = [ 'dataService' ];
export default RiPriorityByProjectQueryService;