// LINT_TAG A1AC404A9BEDCEDCA09C87B7D15DAFFA17C416C92B3AE18FEC1852C83C34E7AB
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
        this.query = {};
        this.mapSource = {};
        this.priorityComboList = ['0','1','2','3','4','5','6','7','8','9'];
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