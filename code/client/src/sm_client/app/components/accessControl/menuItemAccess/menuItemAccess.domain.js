// LINT_TAG 7D33B9DB22013DC13CBC8CCE6DA375D0656FBD44CB76DDD4C1C47D5652ECEAA7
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
