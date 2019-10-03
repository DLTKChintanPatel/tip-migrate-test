// LINT_TAG A34484ADFA97914B63C8D942CBC37684A045A0047C4F7124F2B6235B8D893571
'use strict';
const AP = new WeakMap();
class businessUnitAutoSamplingDomain {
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
        return new businessUnitAutoSamplingDomain();
    }
}

export default businessUnitAutoSamplingDomain;
