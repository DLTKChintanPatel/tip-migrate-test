// LINT_TAG 6096B3EB80FCA10D72AF7F9A08832608A1E1EE1B9D98ED502571AFD0693843CC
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