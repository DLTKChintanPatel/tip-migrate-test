// LINT_TAG 7647098AB7E616875F1A632D6C8861E6C380A176F5D33EF5159A41FAC529694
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