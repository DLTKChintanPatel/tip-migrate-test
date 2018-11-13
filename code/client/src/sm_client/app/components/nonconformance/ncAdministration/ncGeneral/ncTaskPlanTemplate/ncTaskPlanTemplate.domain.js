'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class ncTaskPlanTemplateDomain{
    constructor(){
        AP.set( this, {} );
        this.contractList = {};
        this.templateNameDataEdited = false;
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