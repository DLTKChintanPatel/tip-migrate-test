// LINT_TAG 7D7129368EBB7DEC9E0353145325A2717C4786E95464589FB836E570F5A9ED34
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AmTypeDomain {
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
        this.amTypeGridOriginalData = [];
        this.amTypeGridData = [];
        this.amTypeGridResults = [];
        this.amTypeFilterValue = "";
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedamTypeGridOriginalData = [];
        this.savedamTypeGridData = [];
        this.savedamTypeGridResults = [];
        this.savedamTypeFilterValue = "";
        this.showHistory = false;
        this.memoTextEdited = false;
        this.mapSource = {};
        this.allAttachmentBarSettings = [];
    }

    updateAmTypeGridData() {
        if (this.currentSelectedRecordOriginalData.typeRev > 1) {
            if (this.amTypeGridOriginalData && this.amTypeGridOriginalData.length > 0) {
                let rowIndex = this.amTypeGridOriginalData.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.amTypeGridOriginalData[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
            if (this.amTypeGridData && this.amTypeGridData.length > 0) {
                let rowIndex = this.amTypeGridData.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.amTypeGridData[rowIndex] = this.currentSelectedRecordOriginalData;
                    this.createMapSource();
                }
            }
            if (this.amTypeGridResults && this.amTypeGridResults.length > 0) {
                let rowIndex = this.amTypeGridResults.findIndex(item => item.type == this.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.amTypeGridResults[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.amTypeGridOriginalData.push(this.currentSelectedRecordOriginalData);
            this.amTypeGridData.push(this.currentSelectedRecordOriginalData);
            this.amTypeGridResults.push(this.currentSelectedRecordOriginalData);
            this.createMapSource();
        }
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.amTypeGridData.slice(),
            "paginate": false
        });
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.memoTextEdited = false;
    }

    dumpToLog () {
        $log.info( 'amTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new AmTypeDomain();
    }
}

export default AmTypeDomain;