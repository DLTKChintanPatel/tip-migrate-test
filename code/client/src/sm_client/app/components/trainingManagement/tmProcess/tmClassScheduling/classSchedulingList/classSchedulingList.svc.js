// LINT_TAG 4D1C61A6D21932D653EAA2DF5A0697EFCAD049A0AA2027249FDC6A7D20907F69
'use strict';

class classSchedulingListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new classSchedulingListService( dataService );
    }
}

classSchedulingListService.factory.$inject = [ 'dataService' ];
export default classSchedulingListService;
