// LINT_TAG 58A4DE675E21BD1F60941778E7D1A62682B4F231A100AE89605B0F7A1CF2A7D3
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