// LINT_TAG 990EFC10AB072D7CFC3CC6454E4812000EFC84F7998DC7A328699DC74864613C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiPriorityByPartNumberDomain {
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
        $log.info( 'riPriorityByPartNumberDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiPriorityByPartNumberDomain();
    }
}

export default RiPriorityByPartNumberDomain;