// LINT_TAG 8A9F36E66049F6226CCC304CE6A8793B0057AEB8C90C15F967C6FA1855ACD6B0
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
