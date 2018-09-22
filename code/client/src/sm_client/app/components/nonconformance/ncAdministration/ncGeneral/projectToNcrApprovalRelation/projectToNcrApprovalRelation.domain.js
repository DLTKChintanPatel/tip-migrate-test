// LINT_TAG A195C95F935F2BAD7F4ABE1B643733274ECEFB0575AF9C8C16FDFFDDAE6EA904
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