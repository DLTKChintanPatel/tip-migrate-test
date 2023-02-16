// LINT_TAG DA8D86B8CD3DCFEA0D1551A950D2F43AD14D651049433DF27CDC2332973467AB
'use strict';

class workOrderService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getPreWOQueryData(request) {
        return this.dataService.getPreWOQueryData(request).then(result => result.data);
    }

    getWorkOrder(request) {
        return this.dataService.getWorkOrder(request).then(result => result.data);
    }

    getWorkOrderAssociatedPlan(request) {
        return this.dataService.getWorkOrderAssociatedPlan(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new workOrderService( dataService );
    }
}

workOrderService.factory.$inject = [ 'dataService' ];
export default workOrderService;
