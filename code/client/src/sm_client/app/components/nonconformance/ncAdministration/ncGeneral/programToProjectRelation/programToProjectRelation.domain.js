// LINT_TAG 941991EC4C5AF418B436DB1EB09E0C39B2C547CFD8BBA5589FB4A9489A10E40D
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