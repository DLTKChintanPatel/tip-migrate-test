// LINT_TAG 5220C3A6D1AC1D2C1EC815BEFF8E5DED9634FD0F9966B56137A74A86BA53A17B
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TraceableConfigurationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.fullView = false;
        this.showTraceCodes = true;
        this.partNumberList = [];
        this.snPwadmin = null;
        this.partList = [];
        this.snUpperLevel = {};
        this.lockedSn = 0;
        this.currentGridResults = [];
        this.currentRowIndex = 0;
        this.tcSelectedRow = null;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'traceableConfigurationDomain ', AP.get( this ) );
    }

    static factory () {
        return new TraceableConfigurationDomain();
    }
}

export default TraceableConfigurationDomain;