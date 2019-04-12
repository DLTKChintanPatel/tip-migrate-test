// LINT_TAG 7B94F67A2A35846B73972711D053C7038C4948DABEB67BF2EF060A83F00E0965
'use strict';
import $log from 'hlog';

const GT = new WeakMap();
class GtProcessDomain {
    constructor () {
        GT.set( this, {} );
        this.memoMap = new Map();
        this.isStateFromGtUIConfig = false;
        this.gtSelectRow = { };
        this.gtProcessListGridData = [];
        this.flagChange = false;
        this.gtMapSource = null;
        this.gtSelectRow = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.selectedGtProcessData = [];
    }

    createRecord(){
        this.recordEdited = true;
        this.newRecord = true;
    }
    
    saveCancel(){
        this.recordEdited = false;
        this.newRecord = false;
        this.commentUpdated = false;
        this.attachmentUpdated = false;
    }


    static factory () {
        return new GtProcessDomain();
    }
}

export default GtProcessDomain;