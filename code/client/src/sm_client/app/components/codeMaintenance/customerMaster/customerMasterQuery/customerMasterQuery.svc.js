// LINT_TAG 676B707C8ECB88F495B5F06184D8AE142741E9A673B08F6F2B78224028E149A2
'use strict';

class customerMasterQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new customerMasterQueryService( dataService );
    }
}

customerMasterQueryService.factory.$inject = [ 'dataService' ];
export default customerMasterQueryService;