// LINT_TAG 409AA888B82F13E0047427CC7FE4D4062DF055E907034FBAFDE0B868ED914567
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