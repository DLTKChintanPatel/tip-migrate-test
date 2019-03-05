// LINT_TAG 50F058AA798238A4B8C6FDCBA1D60F80D2850AA71FD1DA6E8E56E904E6056C6C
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
        this.snPwadmin = null
        this.partList = [];
        this.snUpperLevel = {};
        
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