// LINT_TAG 78E57F2476405265016DE44EB67DC370F3708C5483D7C3966C17AE7F835FD935
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class LetterDistributionDomain {
    constructor () {
        this.clear();
        this.mrpStatusList = [ '', 'A', 'U', 'D' ];
        this.letterSetupTypeList = [];
        this.supplierTypeList = [];
        this.srCategoryList = [];
    }

    clear () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = {
            "active": true
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentLetterDistributionGridResults = [];
        this.accessType = "";
        this.readOnly = false;
    }

    dumpToLog () {
        $log.info( 'letterDistributionDomain ', AP.get( this ) );
    }

    static factory () {
        return new LetterDistributionDomain();
    }
}

export default LetterDistributionDomain;
