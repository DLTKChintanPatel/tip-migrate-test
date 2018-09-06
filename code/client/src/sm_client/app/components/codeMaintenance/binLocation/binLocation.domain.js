'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class BinLocationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'binLocationDomain ', AP.get( this ) );
    }   

    static factory () {
        return new BinLocationDomain();
    }
}

export default BinLocationDomain;