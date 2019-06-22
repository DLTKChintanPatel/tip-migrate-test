// LINT_TAG 5792DAD83DA166211AA8DFC82433A25FE1CFB9B7520E8F8F5C952856C95567E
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

    static factory ( dataService ) {
        return new workOrderService( dataService );
    }
}

workOrderService.factory.$inject = [ 'dataService' ];
export default workOrderService;
