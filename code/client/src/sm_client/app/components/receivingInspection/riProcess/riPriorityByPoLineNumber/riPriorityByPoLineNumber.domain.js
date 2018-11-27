// LINT_TAG 1C6DE805B87EF23FD981FC97C40195174F7184DAF881F190FAB5DE7434BF8A45
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiPriorityByPoLineNumberDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.recordEdited = false;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly =false;
        this.queryData = {
            includeChild: false,
            active: true
        };
        this.mapSource = {};
        this.priorityComboList = [0,1,2,3,4,5,6,7,8,9];
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.originalGridData.slice(),
            paginate: false
        });
    }

    dumpToLog () {
        $log.info( 'riPriorityByPoLineNumberDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiPriorityByPoLineNumberDomain();
    }
}

export default RiPriorityByPoLineNumberDomain;