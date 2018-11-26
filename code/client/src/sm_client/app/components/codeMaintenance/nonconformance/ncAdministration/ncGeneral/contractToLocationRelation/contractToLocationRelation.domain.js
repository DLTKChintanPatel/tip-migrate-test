'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class contractToLocationRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.contractList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'contractToLocationRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new contractToLocationRelationDomain();
    }
}

export default contractToLocationRelationDomain;