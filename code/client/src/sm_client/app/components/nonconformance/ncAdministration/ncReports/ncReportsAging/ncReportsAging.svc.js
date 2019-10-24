// LINT_TAG AF4BEAD8E9BAF2AD1423B0E6647718D3C9FDE9B3F64ADCB7DF60C4E51FAA960C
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