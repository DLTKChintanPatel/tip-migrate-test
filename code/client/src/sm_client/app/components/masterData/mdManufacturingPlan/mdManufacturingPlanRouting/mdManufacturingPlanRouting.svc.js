// LINT_TAG EB0E77616475FE2C58F00342C733E9EA250FD9BBE70F38B69A941828188B245D
'use strict';

class MdManufacturingPlanRoutingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSfePwadmin(params) {
        return this.dataService.getSFEPwAdmin(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new MdManufacturingPlanRoutingService( dataService );
    }
}

MdManufacturingPlanRoutingService.factory.$inject = [ 'dataService' ];
export default MdManufacturingPlanRoutingService;