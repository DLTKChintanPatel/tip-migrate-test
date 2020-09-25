// LINT_TAG 4B8623D82B5761C3A2D412004D13DD74BC140DEF5DED624A4F1E01A0A5D83AF5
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