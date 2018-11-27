// LINT_TAG 18ACA30255DDED6D8177F99676301DDCA0418693D94BBD934AE29AD870E63E65
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class contractToProgramRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.contractList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'contractToProgramRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new contractToProgramRelationDomain();
    }
}

export default contractToProgramRelationDomain;