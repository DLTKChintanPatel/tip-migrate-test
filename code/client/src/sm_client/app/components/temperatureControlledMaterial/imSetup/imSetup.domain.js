// LINT_TAG 490AE62BB9014D9B4B33A096A0D2C1A436FE11632B4DF0C1EDBC1119187BAF83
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