// LINT_TAG 71FDC2DB4444FDED2D7A6C0780E66598A7C03204C781B72928FC4939700BC9B7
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
        this.gSerialAssign = null;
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