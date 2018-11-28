// LINT_TAG A2F0A80BD9D3B0704004D043E784A7BBA5761ACA412D21B5192BE36ECE26721C
'use strict';

class RiPriorityByProjectFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRiPriority(params) {
        return this.dataService.saveOrUpdateRiPriority(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiPriorityByProjectFormViewService( dataService );
    }
}

RiPriorityByProjectFormViewService.factory.$inject = [ 'dataService' ];
export default RiPriorityByProjectFormViewService;
