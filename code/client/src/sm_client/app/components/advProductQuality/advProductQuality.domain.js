// LINT_TAG D65DE0C385CCC71CC646A8A78BC2BBAC7A090C0D78D9C415C55A6EFC8554796C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AdvProductQualityDomain {
    constructor () {
        AP.set( this, {} );
        this.currentGridResults = [];
        this.originalApqGridData = [];
        this.selectedApqListRow = null;
        this.allSelectedApqListRows = [];
        this.currentApqRecordIndex = 0;
        this.query = null;
        this.clear ();
    }

    clear () {
        AP.set( this, {} );
        this.apqPwadmin = {};
        this.apqData = {};
        this.processEnabled = false;
        this.userHasEditAccess = false;
    }

    getProcessEnabled () {
        return this.processEnabled && !this.lockedByOther;
    }

    setProcessEnabled ( processEnabled ) {
        this.processEnabled = processEnabled;
    }

    setApqRecord ( apqRecord ) {
        this.apqData.apqRecord = apqRecord;
    }

    getApqRecord () {
        return this.apqData.apqRecord;
    }

    setApqData ( result ) {
        this.apqData = result;
    }

    getApqData () {
        return this.apqData;
    }

    setApqType ( apqType ) {
        this.apqData.apqType = apqType;
    }

    getApqType () {
        return this.apqData.apqType;
    }

    setIsApqRecordViewOnly ( isViewOnly ) {
        this.apqData.isViewOnly = isViewOnly;
    }

    isApqRecordViewOnly () {
        return this.apqData.isViewOnly;
    }

    setApqRecordAdditionalInfo ( additionalInfo ) {
        this.apqData.additionalInfo = additionalInfo;
    }

    getApqRecordAdditionalInfo () {
        return this.apqData.additionalInfo;
    }

    static factory () {
        return new AdvProductQualityDomain();
    }
}

export default AdvProductQualityDomain;