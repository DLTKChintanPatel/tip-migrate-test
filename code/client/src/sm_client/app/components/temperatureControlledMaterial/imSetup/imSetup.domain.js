// LINT_TAG 5B48397DFF11C602CB29657E2AB7BA4C56B6CC630C31423D324AA214CE416D52
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ImSetupDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.originalGridData = [];
        this.currentSelectedRecord = {};
        this.lastSelectedRecord = {};
        this.currentImSetupGridResults = [];
        this.mtsnMap = {};
        this.allAttachmentBarSettings = [];
        this.actualCommentsText = "";
        this.commentsTextUpdated = false;
        this.excludedLocationGridData = [];
        this.previousExcludedLocationGridData = [];
        this.isAddingNewLocateCode = false;
    }

    getDefaultSetup() {
        return {
            "toolNumValidate":               'N',
            "locateCodeValidate":            'N',
            "reqToolNum":                    true,
            "allowShelfLifeExpirationEntry": false,
            "autoGenLabel":                  'F',
            "matlAllocProjectValidate":      true,
        };
    }

    dumpToLog () {
        $log.info( 'imSetupDomain ', AP.get( this ) );
    }

    static factory () {
        return new ImSetupDomain();
    }
}

export default ImSetupDomain;