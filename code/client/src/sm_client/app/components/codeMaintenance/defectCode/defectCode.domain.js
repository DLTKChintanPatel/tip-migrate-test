// LINT_TAG CD5BCA3AF8D1EE42CBCFD47D2DC9680D68DC59A0B3E7F372A51E37FE0CBC11D4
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