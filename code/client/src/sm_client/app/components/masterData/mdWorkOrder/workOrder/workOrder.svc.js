// LINT_TAG 71F78AAD2D0710A61E1355F2905F3D35B7F3E132508E36F36EF01EDE2635C6E0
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
