// LINT_TAG 6CF61702F8E31D318F6C12E6D45F9B977B95086DD9952D1BD176D7F35F2B61CF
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
