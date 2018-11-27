// LINT_TAG E16C640210E8AD3CDFAAB9C90FEFC9430034285781521657B9DACE76A1252209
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