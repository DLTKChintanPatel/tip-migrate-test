// LINT_TAG 3487010BDADC1A02206B5E11A5171F84F57FAF3E27CDFCADEF239D51214F3F87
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