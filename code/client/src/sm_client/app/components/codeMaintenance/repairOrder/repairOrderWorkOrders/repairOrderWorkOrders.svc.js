// LINT_TAG 66547BAF63470621721CB15838B9F7BAF23CD58E8D186A17B08789D14D83C0F
'use strict';

class repairOrderWorkOrdersService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairOrderWorkOrdersService( dataService );
    }
}

repairOrderWorkOrdersService.factory.$inject = [ 'dataService' ];
export default repairOrderWorkOrdersService;
