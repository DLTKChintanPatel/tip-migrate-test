// LINT_TAG 8F597857561C3C21F6C4677134080CA96F1EFCC98FA6A6BD879ADC018A66480D
'use strict';

class RiPriorityByPoLineNumberFormViewService {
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
        return new RiPriorityByPoLineNumberFormViewService( dataService );
    }
}

RiPriorityByPoLineNumberFormViewService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPoLineNumberFormViewService;
