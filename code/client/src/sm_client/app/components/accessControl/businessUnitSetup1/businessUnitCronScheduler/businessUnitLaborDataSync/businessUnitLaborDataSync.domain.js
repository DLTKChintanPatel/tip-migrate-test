// LINT_TAG 4CBE4B450A209069A45FEA9FA5DA008D76AD511BAD6A4054B3E8809A7A5D71AB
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