// LINT_TAG A3B85D3A425798B1B6B884F1B27EDB61713B6D5BB532170391DA33B7E65FA3B8
'use strict';
import $log from 'hlog';

class loggedInUsersListListService {
    constructor(dataService) {
        $log.info("loggedInUsersListListService");
        this.dataService = dataService;
    }

    getLoggedInUsersList(params) {
        return this.dataService.getLoggedInUsersList(params).then(result => result.data);
    }

    getLoggedInUsersColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'loginId',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": "center",
                "dataField": 'machine',
                "caption":   lang.MACHINE
            },
            {
                "alignment": "center",
                "dataField": "businessUnit",
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": "center",
                "dataField": 'connectTime',
                "dataType":  "date",
                "format":    "dd/MM/yyyy HH:mm:ss",
                "caption":   lang.CONNECT_TIME
            },
            {
                "alignment": "center",
                "dataField": "lastActive",
                "dataType":  "date",
                "format":    "dd/MM/yyyy HH:mm:ss",
                "caption":   lang.LAST_ACTIVE
            }
        ];
    }

    static factory(dataService) {
        return new loggedInUsersListListService(dataService);
    }
}

loggedInUsersListListService.factory.$inject = [ 'dataService' ];

export default loggedInUsersListListService;