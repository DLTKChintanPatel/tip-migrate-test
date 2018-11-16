// LINT_TAG 71E836EE7C0D135067A83BEFB6FBF6F18AD558FFCCF7E0F396F6A34349318E58
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class ncProcessReportTypeDomain{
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
        $log.info( 'ncProcessReportTypeDomain ', AP.get( this ) );
    }

    static factory() {
        return new ncProcessReportTypeDomain();
    }
}

export default ncProcessReportTypeDomain;