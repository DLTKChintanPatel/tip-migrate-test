// LINT_TAG CAAF56E72A3C457957353103A6180EF19BCBAD78059BDCE3522439EB641E35BF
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