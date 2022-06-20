// LINT_TAG 3C38380F382DC2233EDF02D14B769A0DE11D051296F2D3DEF78541301573A9E9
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