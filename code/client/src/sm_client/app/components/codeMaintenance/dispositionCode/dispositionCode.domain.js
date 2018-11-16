// LINT_TAG B6E874E57790092CBBDAD0F97E127ED6474E9DF1F1E8D7A6F153907BF8924C98
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DispositionCodeDomain {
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
        $log.info( 'DispositionCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new DispositionCodeDomain();
    }
}

export default DispositionCodeDomain;