// LINT_TAG 2241BE5C209FC406371CD32A70D36896E0B514C4E6538C9D9283160DC6549E8C
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class gtEscalationDomain {
    constructor() {
        AP.set( this, {} );
        this.EscalationList = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'gtEscalationDomain ', AP.get( this ) );
    }

    static factory() {
        return new gtEscalationDomain();
    }
}

export default gtEscalationDomain;