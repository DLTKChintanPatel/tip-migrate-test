// LINT_TAG 4939CB432F880A953F97B177B3A323A7BC6A5DDED94393F83AC7B16C71EA8C53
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
