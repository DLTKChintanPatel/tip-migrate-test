// LINT_TAG 50CE6AE2A1D4F7C6D1FC8A8ACFFCC22939F129F58BE34519B502A69D0C1C5751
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
        this.currentIpGridResults = [];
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
        this.origDetails = { "ipRec": {} };
        this.ipSelectRow = {};
        this.ipMaintenanceListGridData = [];
        this.currentIpGridResults = [];
        this.flagChange = false;
        this.createIP = false;
        this.inactiveList = false;
        this.currentIpRecordIndex = 0;
    }

    static factory() {
        return new IpMainDomain();
    }
}

export default IpMainDomain;