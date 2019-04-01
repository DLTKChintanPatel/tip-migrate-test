// LINT_TAG BD6CA1CD3589FF7C86F3707EBFE38B8C196AA35A1141060E2D2EE662C2E75932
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
            toolNumValidate: 'N',
            locateCodeValidate: 'N',
            reqToolNum: false,
            allowShelfLifeExpirationEntry: false,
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