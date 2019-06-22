// LINT_TAG 320ED0EEC4D9FC9B75D9BCB98CF96BC60F6405CB3A6F5A43628CCEF44317D948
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
        $log.info( 'riPriorityByPoLineNumberDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiPriorityByPoLineNumberDomain();
    }
}

export default RiPriorityByPoLineNumberDomain;