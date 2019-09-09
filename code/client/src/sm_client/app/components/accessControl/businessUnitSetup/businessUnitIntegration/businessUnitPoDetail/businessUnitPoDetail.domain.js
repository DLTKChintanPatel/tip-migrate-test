// LINT_TAG E9198F1AC64CB8C2E0ED72BE5A5D036158413462EB5930DF269A85378668B35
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