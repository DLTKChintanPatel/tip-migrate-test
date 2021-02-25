// LINT_TAG 87573E828AA2846F73DFCD0F07FD011EB145D98081B7916C8C08E8E45EAE3422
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