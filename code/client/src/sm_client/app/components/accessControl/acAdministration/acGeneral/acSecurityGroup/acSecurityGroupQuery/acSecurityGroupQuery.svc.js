// LINT_TAG 567B619D73979EDA404E3B3A0D1514D4E7EC0A06828056E257B55ABBD43A6E1
'use strict';
import $log from 'hlog';

class acSecurityGroupQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getSecurityGroupQueryResult(params) {
        return this.dataService.getSecurityGroupQueryResult(params).then(result => result.data);
    }

    static factory (dataService) {
        return new acSecurityGroupQueryService(dataService);
    }
}

acSecurityGroupQueryService.factory.$inject = ['dataService'];
export default acSecurityGroupQueryService;