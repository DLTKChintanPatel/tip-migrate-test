// LINT_TAG EED3A0DEA1A8DD00486BC47E5488B911EC1E6A759D67DD622DE225718DBC1677
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CaTypeDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.caTypeGridOriginalData = [];
        this.caTypeGridData = [];
        this.caTypeGridResults = [];
        this.caTypeFilterValue = "";
        this.mapSource = {};
    }

    dumpToLog () {
        $log.info( 'caTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new CaTypeDomain();
    }
}

export default CaTypeDomain;