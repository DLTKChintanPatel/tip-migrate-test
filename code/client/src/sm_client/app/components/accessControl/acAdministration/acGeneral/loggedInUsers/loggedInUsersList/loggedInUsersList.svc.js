// LINT_TAG 2DB732B773F62B7B06958B42122BB9E1A1793B4C33A5559416C0A8CBE116DF61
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
    getModuleLicenseUsageData() {
        return this.dataService.getModuleLicenseUsageData().then(result => result.data);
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
                "dataField": 'firstName',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": "center",
                "dataField": 'lastName',
                "caption":   lang.LAST_NAME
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
                "format":    "MM/dd/yyyy HH:mm:ss",
                "caption":   lang.CONNECT_TIME
            },
            {
                "alignment": "center",
                "dataField": "lastActive",
                "dataType":  "date",
                "format":    "MM/dd/yyyy HH:mm:ss",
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