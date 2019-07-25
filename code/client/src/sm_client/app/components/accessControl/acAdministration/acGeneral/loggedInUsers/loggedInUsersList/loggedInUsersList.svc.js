// LINT_TAG A3BEF21E161E09EF94B6FFE9346846763E526CA396D70340E3E89969032FE972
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
                "dataField": 'connectTime',
                "caption":   lang.CONNECT_TIME
            },
            {
                "alignment": "center",
                "dataField": "businessUnit",
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": "center",
                "dataField": "lastActive",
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