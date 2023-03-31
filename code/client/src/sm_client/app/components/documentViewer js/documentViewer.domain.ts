import { Injectable } from "@angular/core";
import $log from 'hlog';

@Injectable({
    providedIn: "root"
})
export class DocumentViewerDomain implements DomainInterface {
    userData: any;

    constructor () {
        AP.set( this, {} );
    }

    onBusinessUnitUpdated(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData) ? userData.businessUnit != this.userData.businessUnit : false;
    }

    clear () {
        this.mapSource = [];
        this.dmPwadmin = {};
        this.memoMap = new Map();
        this.dmTypes = [];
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