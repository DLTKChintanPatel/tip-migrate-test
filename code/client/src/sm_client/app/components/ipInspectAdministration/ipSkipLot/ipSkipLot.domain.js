// LINT_TAG 9C685519D1AF0CB6F3C94957B007EEBF19EF32184D365BF16975DA7F534F15D2
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class IpSkipLotDomain {
    constructor () {
        this.clear();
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
