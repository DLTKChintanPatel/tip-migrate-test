// LINT_TAG C512252B9B69F46E96FF9A60F52C2D40765037C5002228CC7E43DAAC5C4F0623
'use strict';

class RiPriorityByProjectFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRiPriority(params) {
        return this.dataService.saveOrUpdateRiPriority(params).then(result => result.data);
    }

    updateRiRecordsPriority(params) {
        return this.dataService.updateRiRecordsPriority(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiPriorityByProjectFormViewService( dataService );
    }
}

RiPriorityByProjectFormViewService.factory.$inject = [ 'dataService' ];
export default RiPriorityByProjectFormViewService;
