// LINT_TAG 8BF9CBD1E7C777981313CA799A44EB9460B5BC0356BCB6DCD7071CDD1174B763
'use strict';
const AP = new WeakMap();
class businessUnitSrMonthlyResultDomain {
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
        return new businessUnitSrMonthlyResultDomain();
    }
}

export default businessUnitSrMonthlyResultDomain;
