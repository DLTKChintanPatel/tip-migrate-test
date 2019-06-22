// LINT_TAG A1F90086862F7004C5BC65A2887C9F998F90C289EEA283BCAD52CD061A473431
'use strict';

class RiPriorityByPoLineNumberFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRiPriority(params) {
        return this.dataService.saveOrUpdateRiPriority(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiPriorityByPoLineNumberFormViewService( dataService );
    }
}

RiPriorityByPoLineNumberFormViewService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPoLineNumberFormViewService;
