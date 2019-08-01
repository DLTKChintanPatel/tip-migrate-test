// LINT_TAG 6B161E5DF70D341F13E0E9358FE119A819DEEAD1AA0FB9CEA9555616044BCB0C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ExportClassificationDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.active = true;
        this.includeChild = false;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentExportClassificationGridResults = [];
    }

    dumpToLog () {
        $log.info( 'exportClassificationDomain ', AP.get( this ) );
    }

    static factory () {
        return new ExportClassificationDomain();
    }
}

export default ExportClassificationDomain;
