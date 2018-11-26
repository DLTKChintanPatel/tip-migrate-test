'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class dmTaskPlanTemplateDomain{
    constructor(){
        AP.set( this, {} );
        this.contractList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'dmTaskPlanTemplateDomain ', AP.get( this ) );
    }

    static factory() {
        return new dmTaskPlanTemplateDomain();
    }
}

export default dmTaskPlanTemplateDomain;