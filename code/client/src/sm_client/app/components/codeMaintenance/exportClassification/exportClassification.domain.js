// LINT_TAG 73FB8C6527957CAB8502E6F46D63874A0262367C9255DB18634C1DFA9967E787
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
