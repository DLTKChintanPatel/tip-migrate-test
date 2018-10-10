// LINT_TAG F43CB977E12136AFC744261D1B18A32F0DF49AD9C056E397E0F1440834F54DFC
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
