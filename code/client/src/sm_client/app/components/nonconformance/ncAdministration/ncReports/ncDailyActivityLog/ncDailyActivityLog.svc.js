// LINT_TAG 20788F8A9C16B45673686F74AAD5FE808FEB5493AE873456B0E4F995CE16879B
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