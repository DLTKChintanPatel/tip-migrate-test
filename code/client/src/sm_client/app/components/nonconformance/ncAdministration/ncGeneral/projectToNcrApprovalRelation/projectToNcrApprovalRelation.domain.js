// LINT_TAG CFD639F684A86B01907DDE4A9D6C7053A39E382CC4C34BF97D2028CE7D3AA3DD
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class projectToNcrApprovalRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.projectList = [];
        this.originalGridData = [];
        this.usingChildren = false;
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