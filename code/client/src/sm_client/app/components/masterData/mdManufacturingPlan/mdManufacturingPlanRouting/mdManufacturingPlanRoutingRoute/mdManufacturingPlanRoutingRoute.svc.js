'use strict';

class MdManufacturingPlanRoutingRouteService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        return new MdManufacturingPlanRoutingRouteService( dataService );
    }
}

MdManufacturingPlanRoutingRouteService.factory.$inject = [ 'dataService' ];
export default MdManufacturingPlanRoutingRouteService;