// LINT_TAG 20134E2A549BC79D79DA55E29F247272613C05944C87C188999C6B5A0F2C2479
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class ncTaskPlanTemplateDomain {
    constructor() {
        AP.set( this, {} );
        this.contractList = {};
        this.templateNameDataEdited = false;
        this.templateNameList = [];
        this.originalGridData = [];
        this.taskCodeDataEdited = false;
        this.usingChildren = false;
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