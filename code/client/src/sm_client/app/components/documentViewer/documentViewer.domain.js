'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DocumentViewerDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.dmPwadmin = {};
        this.memoMap = new Map();
       
    }

    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'documentViewerDomain ', AP.get( this ) );
    }

    // Object that holds current CA being edited/viewed as returned from the DB, plus any associated vars
    //  ie. caRecord, caTypeObject, various CALines, isCaEditing, isCaCreating, etc
   
    // users PwAdmin security priv information
    setDmPwadmin ( dmPwadmin ) {
        this.dmPwadmin = dmPwadmin;
    }

    getDmPwadmin () {
        return this.dmPwadmin;
    }

    static factory () {
        return new DocumentViewerDomain();
    }
}

export default DocumentViewerDomain;