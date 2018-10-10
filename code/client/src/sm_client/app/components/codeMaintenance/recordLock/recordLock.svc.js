// LINT_TAG 7243267536DE81AA95FE760E00515262FFE77AF2506F765BCB88FFA7C52A589C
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