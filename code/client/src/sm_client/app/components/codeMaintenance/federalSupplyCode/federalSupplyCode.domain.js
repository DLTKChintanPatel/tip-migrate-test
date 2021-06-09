// LINT_TAG FFA4156ED19D9062A7C3BA67066DD94F3CB0D10D1655B45C3E47EDC1F850DA5D
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FederalSupplyCodeDomain {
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
        this.gridSettings = {};
        this.deleteOrReactivateDataFinished = false;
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
        $log.info( 'FederalSupplyCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new FederalSupplyCodeDomain();
    }
}

export default FederalSupplyCodeDomain;
