// LINT_TAG 6E60D2D3810129E497F64380B947A90E5D1FAD185680BE17C5BB8314EE75310C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmTrainingMethodDomain {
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
        $log.info( 'TmTrainingMethodDomain ', AP.get( this ) );
    }   

    static factory () {
        return new TmTrainingMethodDomain();
    }
}

export default TmTrainingMethodDomain;