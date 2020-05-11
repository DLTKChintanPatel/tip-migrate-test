// LINT_TAG 4C732DEF61E382C8E3ACCE74EE029864FDB45936DCF3FFF62D00A2002995C64C
'use strict';

class RiPriorityByPartNumberFormViewService {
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
        return new RiPriorityByPartNumberFormViewService( dataService );
    }
}

RiPriorityByPartNumberFormViewService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPartNumberFormViewService;
