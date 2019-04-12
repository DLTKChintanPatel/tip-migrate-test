// LINT_TAG 126190B1A012FADF7A2A09287581F8C4A758D4953DB68D5FFF163F088AB984C9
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