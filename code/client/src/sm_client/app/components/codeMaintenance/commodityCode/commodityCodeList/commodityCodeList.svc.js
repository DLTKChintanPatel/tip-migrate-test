// LINT_TAG 61F2F91183769DDBF0D5287337DC34DA72F982ABAC294AE77956ADE2DB8F223D
'use strict';

class commodityCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeListService( dataService );
    }
}

commodityCodeListService.factory.$inject = [ 'dataService' ];
export default commodityCodeListService;
