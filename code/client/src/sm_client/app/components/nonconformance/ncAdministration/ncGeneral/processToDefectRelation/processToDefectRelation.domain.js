// LINT_TAG B6E272B16ADB3537885C8726FFD2BF4E87B5A928B327523D6B00435696C1FE99
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class processToDefectRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.processList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'processToDefectRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new processToDefectRelationDomain();
    }
}

export default processToDefectRelationDomain;