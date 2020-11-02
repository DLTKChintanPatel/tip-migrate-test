// LINT_TAG ABEBA97D9D9EF6D701D27A3299BD71043A7333E541E4CD570148413D44C03E09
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
