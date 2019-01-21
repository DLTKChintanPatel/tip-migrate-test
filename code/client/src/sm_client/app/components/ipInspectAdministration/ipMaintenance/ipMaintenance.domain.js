// LINT_TAG D7C370C58EA879E09565CA316B6B966AA8309279C554009196EF02C30835E750
'use strict';
import $log from 'hlog';

const IP = new WeakMap();
class IpMaintenanceDomain {
    constructor () {
        IP.set( this, {} );
        this.ipType = null;
        this.inspectDetails = { "ipRec": {} };
        this.origDetails = {};
        this.ipSelectRow = { };
        this.ipMaintenanceListGridData = [];
        this.flagChange = false;
    }

    getFlagChange () {
        return this.flagChange;
    }

    setFlagChange ( newVal ) {
        this.flagChange = newVal ? true : false;
    }

    static factory () {
        return new IpMaintenanceDomain();
    }
}

export default IpMaintenanceDomain;