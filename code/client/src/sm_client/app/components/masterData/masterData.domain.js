'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class MasterDataDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.ncResults = [];
        this.memoMap = new Map();
       
    }

    setWoList ( woList ) {
        this.woResults = woList;
    }

    getWoList () {
        return this.woResults;
    }
    

    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'masterDataDomain ', AP.get( this ) );
    }

    // Object that holds current CA being edited/viewed as returned from the DB, plus any associated vars
    //  ie. caRecord, caTypeObject, various CALines, isCaEditing, isCaCreating, etc
   

    static factory () {
        return new MasterDataDomain();
    }
}

export default MasterDataDomain;