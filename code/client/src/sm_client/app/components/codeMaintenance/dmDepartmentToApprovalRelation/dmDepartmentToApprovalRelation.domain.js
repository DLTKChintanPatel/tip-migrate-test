// LINT_TAG A431454E9668319D79BB4AA97373F8012198CF10BE5BA356FD2EADE7C389A19D
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class dmDepartmentToApprovalRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.programCodeList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'dmDepartmentToApprovalRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new dmDepartmentToApprovalRelationDomain();
    }
}

export default dmDepartmentToApprovalRelationDomain;