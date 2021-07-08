// LINT_TAG AFF7B5A87BA7703EA75FC2B76FC9676876E6D0D35C1314BF085584B4021FC58A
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
