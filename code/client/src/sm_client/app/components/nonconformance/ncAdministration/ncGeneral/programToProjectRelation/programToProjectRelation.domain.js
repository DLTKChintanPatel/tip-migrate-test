// LINT_TAG EE5C8EBD504DD9E366578C77FDEF7B42D856E94928637F3E920F6F0D988F9E99
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class programToProjectRelationDomain{
    constructor(){
        this.clear();
        this.screenIsViewOnly = false;
        this.contractList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'programToProjectRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new programToProjectRelationDomain();
    }
}

export default programToProjectRelationDomain;
