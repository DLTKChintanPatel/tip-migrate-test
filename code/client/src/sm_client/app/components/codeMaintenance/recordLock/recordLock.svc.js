// LINT_TAG 9CA78CE5F4E1917A7B286A22165FC90174FB5A1095C5584661D8A30FE3CCB717
'use strict';

class RecordLockService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateRecordLockRecord(params) {
        // return this.dataService.saveOrUpdateRecordLock(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        return new RecordLockService( dataService );
    }
}

RecordLockService.factory.$inject = [ 'dataService' ];
export default RecordLockService;