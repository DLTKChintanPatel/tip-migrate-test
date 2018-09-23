// LINT_TAG 75DFBD656A4BA4137A36F8B5FD27E40C5938EE9334A5940CBE04E9FE03C84028
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class programToProjectRelationDomain{
    constructor(){
        AP.set( this, {} );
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