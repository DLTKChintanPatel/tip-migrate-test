// LINT_TAG 1EEB9BAD11E72D8C39D39C2F5E88A0EDF7A53909EEBB3EB8F96934BA72C2CD86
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
