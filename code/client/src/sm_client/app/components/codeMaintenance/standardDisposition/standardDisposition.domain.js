// LINT_TAG C96FFDD06336A438C5543EB6CD5DE2D12A9E63F1FC377E7021664BD3ED35EC78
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