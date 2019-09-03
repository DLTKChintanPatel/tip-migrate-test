// LINT_TAG 7133CC08419AE7F9E15ECDDE98A3B243C71F0397F9F9298DBD95942078A15163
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
