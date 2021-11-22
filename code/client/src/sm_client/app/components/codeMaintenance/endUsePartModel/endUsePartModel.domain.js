// LINT_TAG 1292364DE33C302F4AF842F254E260D45AC2401A973C77865FFCFEAC9E2202A8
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