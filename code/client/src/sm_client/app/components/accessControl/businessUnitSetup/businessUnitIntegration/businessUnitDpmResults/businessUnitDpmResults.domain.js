// LINT_TAG F379D9A751A08370F202B788FBCBA3016EEA9F5074E0C222EBC226460D610A2A
'use strict';
const AP = new WeakMap();
class businessUnitDpmResultsDomain {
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
        return new businessUnitDpmResultsDomain();
    }
}

export default businessUnitDpmResultsDomain;
