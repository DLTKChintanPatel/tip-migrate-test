// LINT_TAG 2AA41EA242E7079EE16E4F23EDD6F2680BDB3BA809178D8D7D97694734D73877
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
        this.accessType = ""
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
