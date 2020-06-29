// LINT_TAG FA95AA3E1C00A67BCAF495126E91C26543DB42CA974B76B68835A623B800ED55
'use strict';

const IP = new WeakMap();

class IpMainDomain {
    constructor () {
        IP.set(this, {});
        this.ipTypes = [];
        this.inspectDetails = { "ipRec": {} };
        this.origDetails = {};
        this.ipSelectRow = {};
        this.ipMaintenanceListGridData = [];
        this.flagChange = false;
        this.gSerialAssign = null;
        this.createIP = false;
        this.readOnly = false;
        this.inactiveList = false;
        this.queryCheckBoxData = {};
        this.clearQueryCheckBoxData();
    }

    createMapSource() {
        this.ipMapSource = new DevExpress.data.DataSource({
            "store":    this.ipMaintenanceListGridData,
            "paginate": false
        });
    }

    clearQueryCheckBoxData() {
        this.queryCheckBoxData.waitingInspection = true;
        this.queryCheckBoxData.startedInspection = false;
        this.queryCheckBoxData.completedInspection = false;
    }

    clear() {
        this.inspectDetails = { "ipRec": {} };
        this.origDetails = {};
        this.ipSelectRow = {};
        this.ipMaintenanceListGridData = [];
        this.flagChange = false;
        this.createIP = false;
        this.inactiveList = false;
    }

    static factory() {
        return new IpMainDomain();
    }
}

export default IpMainDomain;