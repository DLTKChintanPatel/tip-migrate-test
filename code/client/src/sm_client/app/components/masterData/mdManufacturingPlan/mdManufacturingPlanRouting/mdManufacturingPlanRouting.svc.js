// LINT_TAG BB729FDA76E4778CA49ADE0527808F141A7C3A146C0DC333D8E1E020F36CB03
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