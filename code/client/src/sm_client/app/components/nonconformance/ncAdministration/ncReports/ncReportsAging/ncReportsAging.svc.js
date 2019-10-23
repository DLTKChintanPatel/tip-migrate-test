// LINT_TAG 508014954F22CE9FE27DC529FFBFD4F0EC364E12453A1101415B9D8BBE931FDB
'use strict';

class ncReportsAgingService {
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
        return new ncReportsAgingService(dataService);
    }
}

ncReportsAgingService.factory.$inject = [ 'dataService' ];
export default ncReportsAgingService;