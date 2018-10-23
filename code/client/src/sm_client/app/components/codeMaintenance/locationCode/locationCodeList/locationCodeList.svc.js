// LINT_TAG 3D1B00DC513AF885D04394AA55B6C3BB93004F45EE7E80AD32C0A4A671506FA3
'use strict';

class locationCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeListService( dataService );
    }
}

locationCodeListService.factory.$inject = [ 'dataService' ];
export default locationCodeListService;
