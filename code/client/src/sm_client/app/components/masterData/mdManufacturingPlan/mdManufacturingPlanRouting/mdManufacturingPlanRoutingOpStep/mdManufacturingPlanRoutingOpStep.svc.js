'use strict';

class MdManufacturingPlanRoutingOpStepService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    static factory ( dataService ) {
        return new MdManufacturingPlanRoutingOpStepService( dataService );
    }
}

MdManufacturingPlanRoutingOpStepService.factory.$inject = [ 'dataService' ];
export default MdManufacturingPlanRoutingOpStepService;