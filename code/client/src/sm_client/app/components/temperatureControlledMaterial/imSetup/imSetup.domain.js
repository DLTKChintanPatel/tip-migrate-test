// LINT_TAG 7426598BF030351FEBE3E9A6A48E7456380F9C07FB06D6AEA61DDE09ED8837A1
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