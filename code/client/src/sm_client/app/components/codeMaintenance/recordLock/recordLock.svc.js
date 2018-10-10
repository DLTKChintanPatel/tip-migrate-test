// LINT_TAG 32DB7BEE6485CDBA696D551E49EAAC99E358A9B1547E68408E11F5AA9C4038C9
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