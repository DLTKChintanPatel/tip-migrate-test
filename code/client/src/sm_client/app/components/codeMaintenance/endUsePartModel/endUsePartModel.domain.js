// LINT_TAG 158F5BB75823E9D6326F4EC83E5B1B96A6FAFC253B653EDF0241481BCCCD144A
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