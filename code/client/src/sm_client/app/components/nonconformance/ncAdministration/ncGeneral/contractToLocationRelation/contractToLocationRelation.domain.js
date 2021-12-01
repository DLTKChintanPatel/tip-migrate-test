// LINT_TAG 90AEA2C2057DD304E72BB1362ABFBACEFD20F79C39079C122AE9ABC0A7D5BDD2
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class contractToLocationRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.contractList = {};
        this.usingChildren = false;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'contractToLocationRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new contractToLocationRelationDomain();
    }
}

export default contractToLocationRelationDomain;