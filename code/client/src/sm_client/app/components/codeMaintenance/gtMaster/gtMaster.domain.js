// LINT_TAG C13AE7A79495F3A1970ED21520C42F72649083F9BEFE6C8CE395EC4C83F2F00B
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