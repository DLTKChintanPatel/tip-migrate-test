// LINT_TAG C86C62DF9D7FCA1BABCCEC5686EC3A83347F7FB3F4161BB1DA5541A44A4AE431
'use strict';

class RecordLockFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new RecordLockFormViewService( dataService );
    }
}

RecordLockFormViewService.factory.$inject = [ 'dataService' ];
export default RecordLockFormViewService;
