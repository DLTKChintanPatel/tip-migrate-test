// LINT_TAG A9477353D6C3FD6BC97DF43C7C95477B84B7CB0211A65C2441EFDC53A747706D
'use strict';

class ncDailyActivityLogService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getNcTypeList ( modLinkFrom, typeSrClass ) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "modLinkFrom":  modLinkFrom,
            "typeSrClass":  typeSrClass ? typeSrClass : "",
        };
        return this.dataService.getNcTypeList( request ).then( result => result.data );
    }

    static factory (dataService) {
        return new ncDailyActivityLogService(dataService);
    }
}

ncDailyActivityLogService.factory.$inject = ['dataService'];
export default ncDailyActivityLogService;