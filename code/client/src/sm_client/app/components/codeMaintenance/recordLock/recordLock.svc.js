// LINT_TAG 6D28EA60894F2C5EC335822A46BD0E2906A8347AC6695107F896B6073A03FB00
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
