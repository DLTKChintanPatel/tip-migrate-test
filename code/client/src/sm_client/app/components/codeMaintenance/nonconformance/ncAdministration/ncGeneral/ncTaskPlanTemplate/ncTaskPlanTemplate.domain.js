// LINT_TAG 2088910761113E44C7D90277968E3487DFEC168E387E000226875D2F97026478
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class ncTaskPlanTemplateDomain{
    constructor(){
        AP.set( this, {} );
        this.contractList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'ncTaskPlanTemplateDomain ', AP.get( this ) );
    }

    static factory() {
        return new ncTaskPlanTemplateDomain();
    }
}

export default ncTaskPlanTemplateDomain;