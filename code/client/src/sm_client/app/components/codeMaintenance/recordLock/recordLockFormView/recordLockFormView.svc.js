// LINT_TAG 320120E0537524A2D8FEF14785D8535E4372958C050A12CA8B59AE20EFCFE534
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
