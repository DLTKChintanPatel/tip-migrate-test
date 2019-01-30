'use strict';

class repairOrderFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairOrderFormViewService( dataService );
    }
}

repairOrderFormViewService.factory.$inject = [ 'dataService' ];
export default repairOrderFormViewService;