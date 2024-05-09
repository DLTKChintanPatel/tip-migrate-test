import $log from '../../../hiram-logger.js';

const WOS = new WeakMap();

class WOStatusDomain {
    constructor() {
        const init = {
            repairOrderView: false,
            viewAllOperations: true
        };
        WOS.set(this, init);
    }
    clearData() {
        WOS.set(this, {});
    }
    addData(woData) {
        WOS.set(this, angular.merge(WOS.get(this), woData));
        //this.dumpToLog();
    }
    getData() {
        return WOS.get(this);
    }
    dumpToLog() {
        $log.info('woStatusDomain Data:', WOS.get(this));
    }
    static factory() {
        return new WOStatusDomain();
    }
}

export default WOStatusDomain;