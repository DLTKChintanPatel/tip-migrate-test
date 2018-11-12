// LINT_TAG F6C9187570CFDD134F6463832C49BA10BBE80209FBD564AAEA9DDD2755C86120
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
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.caTypeGridOriginalData = [];
        this.caTypeGridData = [];
        this.caTypeGridResults = [];
        this.caTypeFilterValue = "";
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedCaTypeGridOriginalData = [];
        this.savedCaTypeGridData = [];
        this.savedCaTypeGridResults = [];
        this.savedCaTypeFilterValue = "";
        this.showHistory = false;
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