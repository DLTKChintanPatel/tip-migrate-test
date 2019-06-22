// LINT_TAG E991DBF6499665D09AC5B0A9E97262CE68DD910416B31D4BE36BD712EF5C7F0
'use strict';

class WarehouseService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateWarehouseRecord(params) {
        return this.dataService.saveOrUpdateWarehouse(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new WarehouseService( dataService );
    }
}

WarehouseService.factory.$inject = [ 'dataService' ];
export default WarehouseService;