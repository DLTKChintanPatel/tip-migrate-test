// LINT_TAG CA7D77EC32085F2FA2D5BF3374B3347A99B36B056D4E69A72305448F2F887692
import $log from 'hlog';

const OC = new WeakMap();

class BusinessUnitSetupDomain {
    constructor() {
        OC.set(this, {});
        this.initializeDomain();
    }

    initializeDomain() {
        this.screenIsViewOnly = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.edited = false;
        this.businessUnitList = [];
        this.currentBuRecord = {};
        this.originalRecord = {};
        this.editedBuObj = {};
        this.accessType = "";
        this.currentRecordIndex = 0;
    }

    setCurrentRecord(record){
        this.currentBuRecord = record;
        this.originalRecord = angular.copy(this.currentBuRecord);
        this.editedBuObj = {};
        this.edited = false;
        this.saveDataDisable = true;
    }

    clearDomain() {
      this.initializeDomain();
    }

    resetBuObj(){
        // if(this.originalNcType.typeCode != null){
            this.currentBuRecord = angular.copy(this.originalRecord);
        // }else{
        //     this.setDefaults();
        // }
        this.editedBuObj= {};
        this.edited = false;
        this.saveDataDisable = true;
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