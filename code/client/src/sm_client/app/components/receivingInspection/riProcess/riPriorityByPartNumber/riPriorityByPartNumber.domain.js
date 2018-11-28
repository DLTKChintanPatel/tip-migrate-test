// LINT_TAG 77B8F1E76E6BB994541EDC2768EB59F20173B57209BA00E979CBC0891D24A4A2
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
        $log.info( 'riPriorityByPartNumberDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiPriorityByPartNumberDomain();
    }
}

export default RiPriorityByPartNumberDomain;