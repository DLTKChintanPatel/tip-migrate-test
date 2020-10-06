// LINT_TAG 2FE7497C388947E8B5B1777102D2E026050F746A0B61F1D8B34C700AB46424E6
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class LetterDistributionDomain {
    constructor () {
        this.clear();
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
        this.mrpStatusList = [ '', 'A', 'U', 'D' ];
    }

    dumpToLog () {
        $log.info( 'letterDistributionDomain ', AP.get( this ) );
    }

    static factory () {
        return new LetterDistributionDomain();
    }
}

export default LetterDistributionDomain;
