// LINT_TAG 3FBD86090506E39E58CA516F9BFB1442E7B2000D643738761102A4405D331D6B
'use strict';
const AP = new WeakMap();
class businessUnitLetterDistributionDomain {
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
        return new businessUnitLetterDistributionDomain();
    }
}

export default businessUnitLetterDistributionDomain;
