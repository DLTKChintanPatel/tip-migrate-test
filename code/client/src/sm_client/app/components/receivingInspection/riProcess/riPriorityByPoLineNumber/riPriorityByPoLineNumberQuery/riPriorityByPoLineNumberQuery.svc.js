// LINT_TAG A80D94330074593E0E79B205CF5A0F969F590BFD357C3568AA7B2BF0ACDC5621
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