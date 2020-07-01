// LINT_TAG 1BB6D826CCC3590369778F354D7011408C7998A3C8510641FDE0A54FB434FEEF
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class GTMasterDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentSelectedRecord = [];
        this.activeRecords = true;
        this.isGtMasterRecReadOnly = false;
        this.copyWizardNewRecordAssetNumber = "";
        this.copyWizardNewRecordList = [];
        this.lockedToolNum = 0;
        this.enablePrintLable = false;
        this.initLookUpElement();
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
        this.isGtMasterRecReadOnly = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.commentUpdated = false;
        this.attachmentUpdated = false;
        this.saveDataDisable = true;
        if ( this.gtMaster ) {
            this.gtMaster.isInitilized = false;
        }
    }

    initLookUpElement() {
        this.lookUpField = {
            "stockRoom":      "STOCK_ROOM",
            "location":       "STOCK_ROOM_LOCATION",
            "category":       "STANDARD_TOOL_NUMBER",
            "partNumber":     "PART_NUMBER",
            "manufacturer":   "MANUFACTURER",
            "toolClass":      "TOOL_CLASSIFICATION",
            "fedSupplyCode":  "FEDERAL_SUPPLY_CODE",
            "fedSupplyClass": "FEDERAL_SUPPLY_CLASSIFICATION",
            "commRefNum":     "PROCEDURE_CODE",
            "toolFamily":     "TOOL_FAMILY"
        };
    }

    setGtType ( type ) {
        this.gtType = type;
    }

    getGtType() {
        return this.gtType;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'GTMasterDomain ', AP.get( this ) );
    }

    static factory () {
        return new GTMasterDomain();
    }
}

export default GTMasterDomain;
