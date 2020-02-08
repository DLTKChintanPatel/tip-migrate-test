// LINT_TAG CA92F2F700E32F96092ABBC09F80B67851385AD3EE6E82BE206D5C933677C7D1
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ActionDomain {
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
        this.isScreenReadOnly = false;
        this.query = {
            "active": true
        };
        this.mapSource = {};
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    dumpToLog () {
        $log.info( 'actionDomain ', AP.get( this ) );
    }

    static factory () {
        return new ActionDomain();
    }
}

export default ActionDomain;
