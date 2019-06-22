// LINT_TAG 214EB10D7F9EA6007BC5996FD767CBF3F97FDC0C1EF701EDB358C840A38D4211
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class caTaskPlanTemplateDomain{
    constructor(){
        AP.set( this, {} );
        this.contractList = {};
        this.templateNameDataEdited = false;
        this.caCodeDataEdited = false;
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'caTaskPlanTemplateDomain ', AP.get( this ) );
    }

    static factory() {
        return new caTaskPlanTemplateDomain();
    }
}

export default caTaskPlanTemplateDomain;
