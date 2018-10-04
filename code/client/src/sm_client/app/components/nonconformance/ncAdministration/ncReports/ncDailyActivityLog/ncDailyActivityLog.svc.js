// LINT_TAG 4282A55774DBE505D71422F42C70A6C40C2155705559F0600FC9A9263A6F6CA9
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