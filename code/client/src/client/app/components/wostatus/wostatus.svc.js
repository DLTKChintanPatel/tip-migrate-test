'use strict'
import $log from 'hlog';

class WOStatusService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    getWOStatus(viewAll, viewRepairOrder) {
        return this.dataService.getWOStatus(viewAll, viewRepairOrder).then(result => result.data);
    }
    //Returns true if the clocked on work order have a repair order.  
    getWorkOrderHasRepairOrder() {
        return this.dataService.getWorkOrderHasRepairOrder().then(result => result.data);
    }
    static factory(dataService) {
        return new WOStatusService(dataService);
    }
}
WOStatusService.factory.$inject = ['dataService'];

export default WOStatusService;