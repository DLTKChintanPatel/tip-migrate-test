// LINT_TAG 8C17EA76C4A5CB2D2AD1F156C924F25321B40B9DE5350F82CAE19A2FAAFD45AF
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
        this.hostOrganizationMapOpen = false;
    }

    static factory() {
        return new configurationInterfaceDomain();
    }
}

export default configurationInterfaceDomain;