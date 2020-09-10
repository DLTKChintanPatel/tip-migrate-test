// LINT_TAG F109E9A607BBF86028FC105459330EE3385CC742AEF01BB7C2AAB4F2420C4A33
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