// LINT_TAG 310A98C65F0ACEAF350EF5A09BE8945BCB5EFE24516FAA02E8B727A51AA8A41F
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