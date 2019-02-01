// LINT_TAG 2F047C405F6175E482A22C30AFD9212A35661EA34ADE403AE5C98149E51B5FAC
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class caTaskPlanTemplateDomain{
    constructor(){
        AP.set( this, {} );
        this.contractList = {};
        this.templateNameDataEdited = false;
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
