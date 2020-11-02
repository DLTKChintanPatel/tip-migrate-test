// LINT_TAG C9EF658710FFD69F06437C35CE19BBB189D5306F4EFB0B95297F1803B704D741
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class IpSkipLotDomain {
    constructor () {
        this.clear();
        this.recordEdited = false;
        this.visibleItems = [];
        this.originalGridData = [];
        this.currentRecordIndex = {};
        this.queryData = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'ipSkipLotDomain ', AP.get( this ) );
    }

    static factory () {
        return new IpSkipLotDomain();
    }
}

export default IpSkipLotDomain;
