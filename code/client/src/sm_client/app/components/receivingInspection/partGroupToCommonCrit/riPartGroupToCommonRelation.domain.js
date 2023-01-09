// LINT_TAG F9AB07FAD4F44DC0E8B250D7D8946C5BCDDF1E4D59E1DA785FC981A63017E532
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class PartGroupToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.usingChildren = false;
        this.partGroupToCommonRelationGridState = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'riPartGroupToCommonRelationDomain', AP.get( this ) );
    }

    setPartGroupList(data) {
        this.partGroupList = data;
    }

    getPartGroupList() {
        return this.partGroupList;
    }

    getCurrentPartGroupData() {
        return this.currentPartGroupData;
    }

    setCurrentPartGroupData(data) {
        this.currentRecordIndex = this.partGroupListForUI.findIndex(audit => audit.partGroup === data.partGroup);
        this.currentPartGroupData = data;
    }

    getPartGroupListForUI() {
        return this.partGroupListForUI;
    }

    setPartGroupListForUI(data) {
        this.partGroupListForUI = data;
    }

    clearPartGroupToCommCritDomain() {
        this.partGroupList = [];
        this.currentPartGroupData = {};
        this.currentPartGroupRecordIndex = 0;
        this.partGroupListForUI = [];
        this.partGroupGridState = {};
    }

    static factory () {
        return new PartGroupToCommonRelationDomain();
    }
}

export default PartGroupToCommonRelationDomain;