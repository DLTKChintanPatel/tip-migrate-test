// LINT_TAG 67DCA37C48DF97FBEE822296915A4D2F2DD69D0FDE2AE543407A757DFD6635C6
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