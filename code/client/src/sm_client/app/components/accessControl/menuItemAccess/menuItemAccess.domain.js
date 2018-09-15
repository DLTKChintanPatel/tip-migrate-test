// LINT_TAG 3C0205F11E0C793784E8D54BE4782A964FEEBF3B7019DB82C9979C68E928174C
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
      this.moduleList = ["AC","AM","CA","CH","DM","GT","IP","NC","RI","SFE","SN","SPC","SR","TM","MD"];
      this.currentSelectedModule="";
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