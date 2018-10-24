// LINT_TAG 551AF60757F1B44D4C9F1D392B5715A5CD71FC8BABA6C7189298F8E8542D2AFB
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DepartmentDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.includeChild = false;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentDepartmentGridResults = [];
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'departmentDomain ', AP.get( this ) );
    }

    static factory () {
        return new DepartmentDomain();
    }
}

export default DepartmentDomain;
