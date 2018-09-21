// LINT_TAG D915CF69EB5C3FDB837F9135A8354D515E5E5A84EAC4CF81AF12F6B6C516B3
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