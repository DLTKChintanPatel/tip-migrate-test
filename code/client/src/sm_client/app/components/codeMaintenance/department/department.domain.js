// LINT_TAG E15855F5825D818F2AF1421A364872402C35BC0F42BF0D316D9C15697769C08D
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