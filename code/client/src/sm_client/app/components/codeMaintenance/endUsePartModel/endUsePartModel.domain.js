// LINT_TAG 7AE7711CEA9BB6A71FFE4B2CF2244A3CDFE29165E4808FDC817E0F580C59C7AE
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