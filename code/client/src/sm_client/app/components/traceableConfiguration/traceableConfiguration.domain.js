// LINT_TAG 961EA6F165026FF1985452D4CEEBC53851DB8648C457DD31D76410E285907C69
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