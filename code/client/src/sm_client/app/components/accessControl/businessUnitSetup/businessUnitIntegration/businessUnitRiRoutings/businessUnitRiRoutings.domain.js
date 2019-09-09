// LINT_TAG 2E5BADB9150D529FCBBF56C07348E11BD9D3B82C833B91BEE0F0E1501D7C2E22
'use strict';
const AP = new WeakMap();
class businessUnitRiRoutingsDomain {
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
        return new businessUnitRiRoutingsDomain();
    }
}

export default businessUnitRiRoutingsDomain;
