// LINT_TAG FC4A17CD491C8646E870B7E1BFDB84AFA73C97C64BCCD7F81989E86DCE307EBE
'use strict';
const AP = new WeakMap();
class businessUnitPoDetailDomain {
    constructor() {
        AP.set( this, {} );
        this.clear();
    }

    clear() {
        this.active = true;
        this.queryData = {};
        this.securityGroupList = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.agentData = {};
        this.originalGridDataFromInterface = {};
        this.currentSelectedAgent = {};
        this.currentSelectedRecord = {};
        this.currentScreenName = '';
        this.runOnceEnabled = false;
        this.hostOrganizationMapOpen = false;
    }

    static factory() {
        return new businessUnitPoDetailDomain();
    }
}

export default businessUnitPoDetailDomain;