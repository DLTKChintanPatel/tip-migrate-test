// LINT_TAG F7B59C7D756603473EA6C3713C7D640EF2C84748284F00B3E12C59290768CF7B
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
