// LINT_TAG D59A42096E5727958862EE0101F5AF3E4B95E9EF4A71BC925C3C58C0BBE0F3CE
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
        this.queryData.usingChildren = false;
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentEndUsePartModelGridResults = [];
        this.allAttachmentBarSettings = [];
    }

    dumpToLog () {
        $log.info( 'endUsePartModelDomain ', AP.get( this ) );
    }

    static factory () {
        return new EndUsePartModelDomain();
    }
}

export default EndUsePartModelDomain;