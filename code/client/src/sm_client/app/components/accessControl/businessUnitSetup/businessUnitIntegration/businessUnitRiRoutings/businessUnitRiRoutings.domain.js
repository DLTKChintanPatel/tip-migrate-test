// LINT_TAG B7780FE39BF98ED7DF65213C7BFB18CF142F1581C0A5B42FED9A27F819FDF11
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
