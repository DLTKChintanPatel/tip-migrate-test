// LINT_TAG D54F68B38B642A17803CE459A12B9D77FD1880107FD5BBABA0E4E95485F16A41
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class projectToNcrApprovalRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.projectList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'projectToNcrApprovalRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new projectToNcrApprovalRelationDomain();
    }
}

export default projectToNcrApprovalRelationDomain;