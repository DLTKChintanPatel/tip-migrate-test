// LINT_TAG FEA5F582CA126520D14971D63FE4BAD62EB3610A3735A3D23C6342F58B5ADA91
'use strict';

class RiPriorityByProjectFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRiPriority(params) {
        this.dataService.saveOrUpdateRiPriority(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiPriorityByProjectFormViewService( dataService );
    }
}

RiPriorityByProjectFormViewService.factory.$inject = [ 'dataService' ];
export default RiPriorityByProjectFormViewService;
