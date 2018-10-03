// LINT_TAG 96EC2A6B23C5C2C8E08407A65C14FD4E9100FE602ABD92F3D44974634F01E9B9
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