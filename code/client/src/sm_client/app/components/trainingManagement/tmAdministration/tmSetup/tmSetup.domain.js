// LINT_TAG 27AB5A3C9E441715245DFDA774FE40AE78397F82C277D16BCBBC98FCF736723D
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmSetupDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.isEditing = false;
        this.originalGridData = [];
    }

    modifyRecord(){
        this.isEditing = true;
    }

    saveCancel(){
        this.isEditing = false;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'TmSetupDomain ', AP.get( this ) );
    }   

    static factory () {
        return new TmSetupDomain();
    }
}

export default TmSetupDomain;