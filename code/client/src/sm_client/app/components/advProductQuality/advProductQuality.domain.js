// LINT_TAG 528350726C536491D35D50ED7FF49A3F26209B68F05E5051401006100A2E0294
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AdvProductQualityDomain {
    constructor () {
        AP.set( this, {} );
        this.currentGridResults = [];
        this.originalApqGridData = [];
        this.processEnabled = false;
        this.selectedApqListRow = null;
        this.allSelectedApqListRows = [];
        this.currentApqRecordIndex = 0;
        this.query = null;
        this.apqPwadmin = null;
        this.apqData = {};
    }

    clear () {
        AP.set( this, {} );
        this.apqData = {};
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
