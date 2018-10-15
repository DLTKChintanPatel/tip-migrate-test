// LINT_TAG CA7D77EC32085F2FA2D5BF3374B3347A99B36B056D4E69A72305448F2F887692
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