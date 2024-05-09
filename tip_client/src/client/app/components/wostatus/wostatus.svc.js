'use strict'
import $log from '../../../hiram-logger.js';

class WOStatusService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    getWOStatus(viewAll, repairOrderView) {
        return this.dataService.getWOStatus(viewAll, repairOrderView).then(result => result.data);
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