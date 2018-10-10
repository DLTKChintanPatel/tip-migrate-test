// LINT_TAG E211464F097FEF4E00AE63423C37C9AF95D82BB307B89599F1E86303B326EEFF
'use strict';

class RecordLockService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteRecordLock(params) {
        return this.dataService.deleteRecordLock(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        return new RecordLockService( dataService );
    }
}

RecordLockService.factory.$inject = [ 'dataService' ];
export default RecordLockService;