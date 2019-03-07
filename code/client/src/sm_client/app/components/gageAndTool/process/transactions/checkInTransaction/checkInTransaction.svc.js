// LINT_TAG 45913D903A291B4DF45E987394E946CEC658C1E431646EDD70EC6EAD0D80F0BC
'use strict';

class CheckInTransactionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getGtType(params) {
        return this.dataService.getGtType(params).then(result => result.data);
    }
    
    getLoginIdList(params) {
        return this.dataService.getLoginIdList(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        return new CheckInTransactionService( dataService );
    }
}

CheckInTransactionService.factory.$inject = [ 'dataService' ];
export default CheckInTransactionService;