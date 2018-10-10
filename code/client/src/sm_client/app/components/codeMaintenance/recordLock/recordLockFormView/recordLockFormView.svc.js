// LINT_TAG 4CA4BA413ED0DB4EAAEB3E362710CCF2726DD14F5918C1E82820D497D2D501CD
'use strict';

class RecordLockFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecordLock(params) {
        return this.dataService.saveOrUpdateRecordLock(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RecordLockFormViewService( dataService );
    }
}

RecordLockFormViewService.factory.$inject = [ 'dataService' ];
export default RecordLockFormViewService;
