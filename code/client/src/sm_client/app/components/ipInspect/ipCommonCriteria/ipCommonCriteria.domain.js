'use strict';
import $log from 'hlog';

const CC = new WeakMap();
class IpCommonCriteriaDomain {
    constructor(){
        CC.set(this, {});
        this.memoMap = new Map();
        this.newQueryExecuted = false;
                
        this.mapSource = [];
        this.criteriaGridData = [];
        this.originalSelectedListRow = null;
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];

        this.query = {
            critCode: null,
            skillLevel: null,
            defectLocation: null,
            referenceLocation: null,
            critDate: null,
            whoModified: null,
            critStatus: null,
            revisionRequired: false,
            active: false
        };

        this.editAccess = false;
        this.viewAccess = false;
        this.editingRecord = false;
        this.newRecord = false;
    }

    clear() {
        CC.set(this, {});
        this.memoMap.clear();
        this.newQueryExecuted = false;
                
        this.mapSource = [];
        this.criteriaGridData = [];
        this.originalSelectedListRow = null;
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        
        this.query = {
            critCode: null,
            skillLevel: null,
            defectLocation: null,
            referenceLocation: null,
            critDate: null,
            whoModified: null,
            critStatus: null,
            revisionRequired: false,
            active: false
        };
        
        this.editAccess = false;
        this.viewAccess = false;
        this.editingRecord = false;
        this.newRecord = false;
    }

    getMemoText(keyString){
        if (this.memoMap.has(keyString)) {
            return this.memoMap.get(keyString)
        } else {
            return null
        }
    }

    setMemoText(keyString, keyValue){
        this.memoMap.set(keyString, keyValue)
    }

    clearMemoText() {
        this.memoMap.clear();
    }

    getSelectedListRow(){
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow){
        this.selectedListRow = selectedListRow
    }

    getCurrentGridResults(){
        return this.currentGridResults;
    }

    setCurrentGridResults(data){
        this.currentGridResults = data
    }

    dumpToLog () {
        $log.info( 'specificCriteriaDomain ', CC.get( this ) );
    }

    static factory () {
        return new IpCommonCriteriaDomain();
    }
}

export default IpCommonCriteriaDomain;