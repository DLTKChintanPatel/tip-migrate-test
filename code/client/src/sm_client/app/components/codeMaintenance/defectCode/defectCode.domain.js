// LINT_TAG FD21FDADC7E5D920C7D9497452BED94215AD36677B6DA6006EB0C8CD2A498615
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DefectCodeDomain {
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
        $log.info( 'DefectCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new DefectCodeDomain();
    }
}

export default DefectCodeDomain;