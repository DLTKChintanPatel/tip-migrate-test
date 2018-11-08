// LINT_TAG 6F997FF210F64B340BCE40ABADC9F10C4C87AF5AC0A48BFAF3D51D785AE35BB5
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class PartGroupToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'amPartGroupToCommonRelationDomain', AP.get( this ) );
    }

    setPartGroupList(data){
        this.partGroupList = data;
    }

    getPartGroupList(){
        return this.partGroupList
    }

    getCurrentPartGroupData(){
        return this.currentPartGroupData 
    }

    setCurrentPartGroupData(data){
        this.currentRecordIndex = this.partGroupListForUI.findIndex(audit => audit.partGroup === data.partGroup);
        this.currentPartGroupData = data
    }

    getPartGroupListForUI(){
        return this.partGroupListForUI
    }

    setPartGroupListForUI(data){
        this.partGroupListForUI = data
    }

    clearPartGroupToCommCritDomain(){
        this.partGroupList = []
        this.currentPartGroupData ={};
        this.currentPartGroupRecordIndex = 0
        this.partGroupListForUI =[]
        this.partGroupGridState = {}
    }

    static factory () {
        return new PartGroupToCommonRelationDomain();
    }
}

export default PartGroupToCommonRelationDomain;