'use strict';

class MdManufacturingPlanRoutingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    static factory ( dataService ) {
        return new MdManufacturingPlanRoutingService( dataService );
    }
}

MdManufacturingPlanRoutingService.factory.$inject = [ 'dataService' ];
export default MdManufacturingPlanRoutingService;