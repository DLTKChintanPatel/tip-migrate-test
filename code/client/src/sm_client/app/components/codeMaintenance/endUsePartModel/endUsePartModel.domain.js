// LINT_TAG 11574C2123BC024E77B4E2F1C57A55FE06418E96752560B6489044B2E6928D30
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class EndUsePartModelDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentEndUsePartModelGridResults = [];
    }

    dumpToLog () {
        $log.info( 'endUsePartModelDomain ', AP.get( this ) );
    }

    static factory () {
        return new EndUsePartModelDomain();
    }
}

export default EndUsePartModelDomain;