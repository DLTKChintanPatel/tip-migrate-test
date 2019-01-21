// LINT_TAG CB1AEFD96603C739D19E4F65885639D31366A1E11E53B93F58C817B89A451AC9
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
