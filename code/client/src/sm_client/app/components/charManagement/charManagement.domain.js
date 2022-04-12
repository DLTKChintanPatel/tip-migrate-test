// LINT_TAG 3D535D332D1BD373843F402A37BD94B46E2BC5D023A1DCF41D255B67DDA99CCB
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
        this.ipSetup = null;
        this.riSetup = null;
        this.exporting = false;
        this.loadCounter = 0;
        this.segmentsDetected = true;
        this.activePartNumRelList = [];
    }

    getIpRiSetup(inspectionType) {
        return inspectionType == "IP" ? this.ipSetup : this.riSetup;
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
