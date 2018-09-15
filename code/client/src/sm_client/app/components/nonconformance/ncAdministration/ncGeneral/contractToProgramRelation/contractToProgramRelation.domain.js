// LINT_TAG 6E913EF84354C2DD1B4DF038CC64228444F6C6F2144FFEC42A5A6B57CA579DD1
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