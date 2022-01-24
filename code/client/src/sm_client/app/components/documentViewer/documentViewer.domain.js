// LINT_TAG 2A1BD333EFE8C50F44E1EA9C8AC0E206C97ED577EEA210293C3A043DCB9BA15C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DocumentViewerDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.dmPwadmin = {};
        this.memoMap = new Map();
        this.dmTypes = [];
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