// LINT_TAG C2A9FD18A28A3E4A5544AACF49BC74A66C6DC01AA7CBDE8DFE3B24B9519AE67C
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