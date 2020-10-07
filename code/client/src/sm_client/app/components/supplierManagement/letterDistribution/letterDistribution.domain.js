// LINT_TAG 6D3EA78A97B6ECC1737186360A2E827432E53266A51682BEF517B22786378C4C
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
