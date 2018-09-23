// LINT_TAG 14377B37AE7905B038CD6E422FDAA449D871B86F63E0E6ACC836BA5D5D3E2CF8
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