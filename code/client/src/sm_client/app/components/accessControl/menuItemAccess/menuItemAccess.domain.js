// LINT_TAG 37EE6B7AD5214B5B3B3130DCD907B8FAF35DAF864A82FEF7103BCC12E86665E0
import $log from 'hlog';

const OC = new WeakMap();

class MenuItemAccessDomain {
    constructor() {
        OC.set(this, {});
        this.initializeDomain();
    }

    initializeDomain() {
      this.securityGroupGridData = [];
      this.firstLoad = true;
      this.currentRecordIndex = 0;
      this.currentSelectedSecurityGroupRecord = {};
      this.currentSecurityGroupGridResults = [];
      this.saveDataDisable = true;
      this.isDataModified = false;
      this.deleteDisable = true;
      this.createNewDisable = true;
      this.isCopyHeaderDisable = true;
      this.reactivateDisable = true;
      this.auditTrailDisable = true;
      this.isCreatingNewSpecificInstruction = false;
      this.moduleList = [];
      this.currentSelectedModule="";
      this.accessTypeChanged = false;
    }

    clearDomain() {
      this.initializeDomain();
    }

    dumpToLog() {
        $log.info('menuItemAccess', OC.get(this));
    }

    dataModified(){
        console.log("Data Modified");
    }

    static factory() {
        return new MenuItemAccessDomain();
    }
}

export default MenuItemAccessDomain;
