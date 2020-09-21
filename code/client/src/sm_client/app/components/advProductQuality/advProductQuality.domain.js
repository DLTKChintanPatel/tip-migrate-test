// LINT_TAG 7292EA1DDFE907E0D5FFA31CEDF0C5557D489BA06B796E0F442A8ECD2838FE01
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AdvProductQualityDomain {
    constructor () {
        AP.set( this, {} );
        this.init();
        this.currentGridResults = [];
        this.originalApqGridData = [];
        this.processEnabled = false;
        this.selectedApqListRow = null;
        this.allSelectedApqListRows = [];
        this.currentApqRecordIndex = 0;
        this.query = null;
        this.apqPwadmin = null;
    }

    getProcessEnabled () {
        return this.processEnabled && !this.lockedByOther;
    }

    setProcessEnabled ( processEnabled ) {
        this.processEnabled = processEnabled;
    }

    init() {
        this.apqType = {};
    }

    setApqType(apqType) {
        this.apqType = apqType;
    }

    clear () {
        AP.set( this, {} );
    }

    static factory () {
        return new AdvProductQualityDomain();
    }
}

export default AdvProductQualityDomain;
