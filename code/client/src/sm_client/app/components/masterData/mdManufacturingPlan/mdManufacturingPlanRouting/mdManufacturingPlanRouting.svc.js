// LINT_TAG B66F8BE31D0F751146C39D31550BB8240E9A02972251249DE79673F61067F98E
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