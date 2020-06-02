// LINT_TAG CCC7D8026A1C79D5194C5E2031A680A5B47D6B446CCB103FFC9C850AD8E2BFD8
'use strict';

class TransactionLogService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateSecurityGroup(params) {
        return this.dataService.saveOrUpdateSecurityGroup(params).then(result => result.data.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TransactionLogService( dataService );
    }
}

TransactionLogService.factory.$inject = [ 'dataService' ];
export default TransactionLogService;
