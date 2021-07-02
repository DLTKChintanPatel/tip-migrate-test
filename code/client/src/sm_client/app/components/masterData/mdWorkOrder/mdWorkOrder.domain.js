// LINT_TAG D3008C5D22EBCDDF3725A53E06882F8ABD0F903751EAAC10721ECE822E9D0FE2
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class MdWorkOrderDomain {
    constructor () {
        this.clear();
    }

    // Object that holds the current selected grid row data
    getSelectedListRow () {
        return this.selectedListRow;
    }

    setSelectedListRow ( selectedListRow ) {
        this.selectedListRow = selectedListRow;
    }

    // Object that holds the original list grid data
    setOriginalGridData ( results ) {
        this.originalGridData = results;
    }

    getOriginalGridData () {
        return this.originalGridData;
    }

    // Object that holds the current sorted and filtered list grid data
    setCurrentGridResults ( results ) {
        this.currentGridResults = results;
    }

    getCurrentGridResults () {
        return this.currentGridResults;
    }

    setIsWoCreating ( value ) {
        this.woData.isWoCreating = value;
    }

    getIsWoCreating () {
        return ( this.woData.isWoCreating ? this.woData.isWoCreating : false );
    }

    setIsWoUpdating ( value ) {
        this.woData.isWoUpdating = value;
    }

    getIsWoUpdating () {
        return ( this.woData.isWoUpdating ? this.woData.isWoUpdating : false );
    }

    setWorkOrderNotesData ( data ) {
        this.workOrderNotesData = data;
    }

    getWorkOrderNotesData () {
        return this.workOrderNotesData;
    }

    clear () {
        AP.set( this, {} );
        this.mapSource = [];
        this.woData = {};
        this.currentWorkOrderData = {};
        this.originalGridData = [];
        this.currentGridResults = [];
        this.selectedListRow = null;
        this.workOrderNotesData = null;
        this.currentWoRecordIndex = 0;
        this.active = true;
        this.alreadyCreated = false;
        this.memoMap = new Map();
        this.mdSetup = {};
        this.sfeWorkOrderPriorityList = [];
        this.loadPriorityList = true;
        this.allAttachmentBarSettings = [];
    }

    dumpToLog () {
        $log.info( 'mdWorkOrderDomain ', AP.get( this ) );
    }

    // Object that holds current CA being edited/viewed as returned from the DB, plus any associated vars
    //  ie. caRecord, caTypeObject, various CALines, isCaEditing, isCaCreating, etc

    static factory () {
        return new MdWorkOrderDomain();
    }
}

export default MdWorkOrderDomain;