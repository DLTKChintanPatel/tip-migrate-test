// LINT_TAG 2D1D5DCB877ADB2DDB32E6D25B49122D2A954CA374ED893FF3615DC9007E3CDE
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