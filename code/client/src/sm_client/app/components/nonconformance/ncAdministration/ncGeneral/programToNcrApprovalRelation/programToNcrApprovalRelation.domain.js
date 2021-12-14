// LINT_TAG 58AC76DD7F7040572A096FCD853A1C2DAF7A82E8D60E34B7E659942570556BD3
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class programToNcrApprovalRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.programCodeList = [];
        this.originalGridData = [];
        this.selectedFactory = null;
        this.usingChildren = false;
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