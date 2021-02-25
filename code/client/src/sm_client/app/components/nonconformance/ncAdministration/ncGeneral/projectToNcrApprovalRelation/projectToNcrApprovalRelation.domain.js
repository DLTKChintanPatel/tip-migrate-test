// LINT_TAG 9C61965EE32FFEE3A2131DEA5B9AB8E3A2953DD287CED82D65C0BBE0ACB71C5C
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class projectToNcrApprovalRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.projectList = [];
        this.originalGridData = [];
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'projectToNcrApprovalRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new projectToNcrApprovalRelationDomain();
    }
}

export default projectToNcrApprovalRelationDomain;