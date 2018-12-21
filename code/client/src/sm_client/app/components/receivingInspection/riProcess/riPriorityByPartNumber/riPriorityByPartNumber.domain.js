// LINT_TAG 740D76015EB91F27C59B2448732010968DCBAA95C53FF7186C91E3FB7BBB5F15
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
