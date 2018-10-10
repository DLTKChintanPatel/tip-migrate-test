// LINT_TAG 50265ED457488916FC676A2317BCE612B4FE709A30E0F86AD17629343C10F569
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