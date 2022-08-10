// LINT_TAG 56ECB494DBADFE2E8DA47487EFFB4014CD08967E82363127F15DDE606B39C193
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class caTaskPlanTemplateDomain {
    constructor() {
        AP.set( this, {} );
        this.contractList = {};
        this.templateNameDataEdited = false;
        this.caCodeDataEdited = false;
        this.usingChildren = false;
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
