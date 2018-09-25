// LINT_TAG 37F6C7D0F0495BFD84B2AFCAF19B9AA70A1B4988DBDAFEE16505C5DFC568CCCE
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class programToNcrApprovalRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.programCodeList = {};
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