// LINT_TAG EED89608F7871F9B4DD01E7F3AE3CD0F8097378353B7FFA1BD5F7897F83DB289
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