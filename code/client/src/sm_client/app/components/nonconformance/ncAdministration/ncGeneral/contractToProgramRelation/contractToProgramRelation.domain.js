// LINT_TAG 86E28725D8FDABC75E12A688CDF9BB01EB125C9A5E58E20A1C7AE7983FAA25F0
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class contractToProgramRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.contractList = [];
        this.usingChildren = false;
        this.contractProgramData = {};
        this.selectedContract = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'contractToProgramRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new contractToProgramRelationDomain();
    }
}

export default contractToProgramRelationDomain;