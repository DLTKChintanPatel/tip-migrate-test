// LINT_TAG 2F6F626E3DEEC4D9931794740683B0E2B8DDD47CE9658F10F80C9051E6EF9342
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class PartGroupToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.usingChildren = false;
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