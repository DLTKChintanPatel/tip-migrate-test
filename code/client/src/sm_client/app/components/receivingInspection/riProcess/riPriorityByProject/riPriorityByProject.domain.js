// LINT_TAG 3338380590A60C856C4C09FA744B21090C89C70292AB4E47B7827C7E8238E64A
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiPriorityByProjectDomain {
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
        $log.info( 'riPriorityByProjectDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiPriorityByProjectDomain();
    }
}

export default RiPriorityByProjectDomain;