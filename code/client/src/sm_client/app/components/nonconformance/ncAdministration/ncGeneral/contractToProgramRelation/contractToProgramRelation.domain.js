// LINT_TAG 985872564542F6B4A35C0831EDBB35CCCA7FDF61116D769141BD500C13BAD23A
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