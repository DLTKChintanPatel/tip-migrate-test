// LINT_TAG CC3AE6EEBE9A655E8A287B0755C5AD859DA970414FF38962C24E37A6DB00A0EC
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