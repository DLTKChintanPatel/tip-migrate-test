// LINT_TAG A44EA2566F7DDF5507FD19EAD98977F9B168366CD0CEF40F59C002CCAC0327B9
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