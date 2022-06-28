// LINT_TAG 8E67590FD749E820A9ACFF9ECB62FDA560029C16E14F09F00A56532FBAB393AE
'use strict';
const AP = new WeakMap();
class businessUnitLaborDataSyncDomain {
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
        return new businessUnitLaborDataSyncDomain();
    }
}

export default businessUnitLaborDataSyncDomain;