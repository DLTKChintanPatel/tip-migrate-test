// LINT_TAG D37CF4F6C72258759783A8A5FC265D787CD479A0848655D2658F460BDA22A57E
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CAHumanFactoryCategoryDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryData = {};
        this.active = true;
        this.approvalGroupGridData = [];
        this.queryDataRow = {};
        this.saveCaCategoryDataGridData = [];
        this.caHumanFactoryCategoryGridData = [];
    }
    

    clearQueryData() {
        this.queryData = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'caHumanFactoryCategoryDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CAHumanFactoryCategoryDomain();
    }
}

export default CAHumanFactoryCategoryDomain;