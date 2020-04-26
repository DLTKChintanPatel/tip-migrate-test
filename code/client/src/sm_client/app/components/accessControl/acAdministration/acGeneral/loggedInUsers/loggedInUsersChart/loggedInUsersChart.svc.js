// LINT_TAG A3B85D3A425798B1B6B884F1B27EDB61713B6D5BB532170391DA33B7E65FA3B8
'use strict';
import $log from 'hlog';

class loggedInUsersChartService {
    constructor(dataService) {
        $log.info("loggedInUsersChartService");
        this.dataService = dataService;
    }

    getLoggedInUsersHist(params) {
        return this.dataService.getLoggedInUsersHist(params).then(result => result.data);
    }

    static factory(dataService) {
        return new loggedInUsersChartService(dataService);
    }
}

loggedInUsersChartService.factory.$inject = [ 'dataService' ];

export default loggedInUsersChartService;