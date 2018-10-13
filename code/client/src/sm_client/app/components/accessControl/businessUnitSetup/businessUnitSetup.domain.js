// LINT_TAG 573D0971EE659F0CD5E73291913E6DF35E8FF73E2B3AD65858B24505658FF1A2
import $log from 'hlog';

const OC = new WeakMap();

class BusinessUnitSetupDomain {
    constructor() {
        OC.set(this, {});
        this.initializeDomain();
    }

    initializeDomain() {
        this.businessUnitList = [];
        this.currentBuRecord = {};
        this.originalRecord = {};
    }

    setCurrentRecord(record){
        this.currentBuRecord = record;
        this.originalRecord = angular.copy(this.currentBuRecord);
    }

    clearDomain() {
      this.initializeDomain();
    }

    dumpToLog() {
        $log.info('businessUnitSetup', OC.get(this));
    }

    dataModified(){
        console.log("Data Modified");
    }

    static factory() {
        return new BusinessUnitSetupDomain();
    }
}

export default BusinessUnitSetupDomain;