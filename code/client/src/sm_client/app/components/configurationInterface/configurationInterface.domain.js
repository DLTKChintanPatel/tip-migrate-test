// LINT_TAG D981DD63B787CA371B790AC0D2EF6ACDC2F2DBB7C1690368767F76FC63C6E8D5
'use strict';
const AP = new WeakMap();
class configurationInterfaceDomain {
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
        this.originalGridData = [];
        this.originalGridDataFromInterface = {};
        this.currentSelectedAgent = {};
        this.currentSelectedRecord = {};
        this.currentScreenName = '';
        this.runOnceEnabled = false;
        this.hostOrganizationMapOpen = false;
        this.disableAgent = false;
    }

    static factory() {
        return new configurationInterfaceDomain();
    }
}

export default configurationInterfaceDomain;