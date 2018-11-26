// LINT_TAG 1297A8DD2011070231375FA299793D8828B471155A44D6BCF0DACCECD6F1856D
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