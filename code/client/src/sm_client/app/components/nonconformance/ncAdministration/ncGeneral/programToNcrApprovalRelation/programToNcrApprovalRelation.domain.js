// LINT_TAG C60C52B4D7D5F52DAF0B722873E92E93448CFEA7FEB94AB4BA4590720824A9FE
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class programToNcrApprovalRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.programCodeList = [];
        this.originalGridData = [];
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'programToNcrApprovalRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new programToNcrApprovalRelationDomain();
    }
}

export default programToNcrApprovalRelationDomain;