// LINT_TAG B85DAAE5DC9AB0E2F1FD4F705835E15321E1A68266B44879108161EAB185C289
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class InspectionLevelToLotQtyDomain {

    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.inspectionLevelGridOriginalData = [];
        this.inspectionLevelGridData = [];
        this.inspectionLevelGridResults = [];
        this.inspectionLevelFilterValue = "";
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedinspectionLevelGridOriginalData = [];
        this.savedinspectionLevelGridData = [];
        this.savedinspectionLevelGridResults = [];
        this.savedinspectionLevelFilterValue = "";
        this.showHistory = false;
        this.memoTextEdited = false;
        this.mapSource = {};
    }

    updateInspectionLevelGridData() {
        if(this.currentSelectedRecordOriginalData.typeRev > 1) {
            if(this.inspectionLevelGridOriginalData && this.inspectionLevelGridOriginalData.length > 0) {
                let rowIndex = this.inspectionLevelGridOriginalData.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if(rowIndex != -1) {
                    this.inspectionLevelGridOriginalData[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
            if(this.inspectionLevelGridData && this.inspectionLevelGridData.length > 0) {
                let rowIndex = this.inspectionLevelGridData.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if(rowIndex != -1) {
                    this.inspectionLevelGridData[rowIndex] = this.currentSelectedRecordOriginalData;
                    this.createMapSource();
                }
            }
            if(this.inspectionLevelGridResults && this.inspectionLevelGridResults.length > 0) {
                let rowIndex = this.inspectionLevelGridResults.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if(rowIndex != -1) {
                    this.inspectionLevelGridResults[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.inspectionLevelGridOriginalData.push(this.currentSelectedRecordOriginalData);
            this.inspectionLevelGridData.push(this.currentSelectedRecordOriginalData);
            this.inspectionLevelGridResults.push(this.currentSelectedRecordOriginalData);
            this.createMapSource();
        }
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.inspectionLevelGridData.slice(),
            paginate: false
        });
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    dumpToLog () {
        $log.info( 'inspectionLevelToLotQtyDomain ', AP.get( this ) );
    }

    static factory () {
        return new InspectionLevelToLotQtyDomain();
    }
}

export default InspectionLevelToLotQtyDomain;