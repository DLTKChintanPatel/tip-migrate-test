// LINT_TAG 5126449EB3964A220AD22317304E5A890A9DDA325AB12F227D14772CB2CD5BF3
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class StandardDispositionDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
    }

    createRecord(){
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited(){
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel(){
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'StandardDispositionDomain ', AP.get( this ) );
    }   

    static factory () {
        return new StandardDispositionDomain();
    }
}

export default StandardDispositionDomain;