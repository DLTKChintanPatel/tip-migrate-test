// LINT_TAG DDDD26B6CF2D855F632C1DC380E43050400ECAC247CCE31EC2415263D93CC690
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