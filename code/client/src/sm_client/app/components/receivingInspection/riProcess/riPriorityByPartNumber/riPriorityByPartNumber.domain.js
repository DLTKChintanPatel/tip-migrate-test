// LINT_TAG BBA2F09CF8DAB081C96C3C15E3FE49DA17FED5E4ED6DE9091E19DD4106474AD4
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