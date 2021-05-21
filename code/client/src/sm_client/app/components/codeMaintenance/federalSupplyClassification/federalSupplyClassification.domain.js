// LINT_TAG 10900C27832899A811E8E66AAC1A45E5D74C76B6DF6EFCCB99C14C91CA69E3DB
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FederalSupplyClassificationDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.gridSettings = null;
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    dumpToLog () {
        $log.info( 'FederalSupplyClassificationDomain ', AP.get( this ) );
    }

    static factory () {
        return new FederalSupplyClassificationDomain();
    }
}

export default FederalSupplyClassificationDomain;