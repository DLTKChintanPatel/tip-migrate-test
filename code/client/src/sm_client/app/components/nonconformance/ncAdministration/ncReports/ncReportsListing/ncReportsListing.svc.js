// LINT_TAG 616B7A1360BE6D31E5ADDE8B74E050195A640F93B7A65C5F9BFC80501A4D5CCD
'use strict';

class ncReportsListingService {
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
        return new ncReportsListingService(dataService);
    }
}

ncReportsListingService.factory.$inject = [ 'dataService' ];
export default ncReportsListingService;