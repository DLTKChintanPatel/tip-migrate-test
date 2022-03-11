// LINT_TAG CAFD4235AB288D1D2D5D85C6FC6CCFA7BE9F802B5576CEBBFD10E923BB2640E3
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CharManagementDomain {
    constructor () {
        this.clear();
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.originalGridData = [];
        this.gridSettings = {};
        this.charManagementListGridData = [];
        this.fileRef = null;
        this.charManagementRecord = null;
        this.currentSelectedRecord = null;
        this.originalSelectedRecord = null;
        this.currentRecordIndex = -1;
        this.newRecord = false;
        this.recordEdited = false;
        this.findFormLoaded = {};
        this.isDeletingOrReactivating = false;
        this.userHasEditAccess = true;
        this.bubbleList = [];
        this.updatedBubbleList = [];
        this.tesseractWorker = null;
        this.ipRiSetup = {};
        this.exporting = false;
        this.loadCounter = 0;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'charManagementDomain ', AP.get( this ) );
    }

    static factory () {
        return new CharManagementDomain();
    }
}

export default CharManagementDomain;
