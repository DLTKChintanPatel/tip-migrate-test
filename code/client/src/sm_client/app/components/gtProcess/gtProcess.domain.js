// LINT_TAG 106B9D36AD302008F58AC702DB3DC7ED737F5CEF915BA12D0499B433D0637DE6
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
        this.saveDataDisable = true;
        this.selectedGtProcessData = [];
    }

    createRecord(){
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }
    
    saveCancel(){
        this.recordEdited = false;
        this.newRecord = false;
        this.commentUpdated = false;
        this.attachmentUpdated = false;
        this.saveDataDisable = true;
    }


    static factory () {
        return new GtProcessDomain();
    }
}

export default GtProcessDomain;