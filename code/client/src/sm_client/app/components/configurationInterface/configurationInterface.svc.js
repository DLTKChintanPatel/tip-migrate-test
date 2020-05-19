// LINT_TAG 3ABEAE6AF178B4A9C5E7992D7E553E2C1AC67D73C00AF6990EB166A28C7032E4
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
