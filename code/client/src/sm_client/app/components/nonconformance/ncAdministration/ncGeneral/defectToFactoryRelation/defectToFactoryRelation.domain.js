'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class defectToFactoryRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.defectList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'defectToFactoryRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new defectToFactoryRelationDomain();
    }
}

export default defectToFactoryRelationDomain;