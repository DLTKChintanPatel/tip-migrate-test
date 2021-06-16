// LINT_TAG 95ECC8AC196980584073AFD49671A9CFF9A873DBB8D816FB2407404ADF8FB8AD
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class rskEscalationDomain {
    constructor() {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.originalGridData = {};
        this.EscalationList = {};
        this.mapSource = {};
    }

    dumpToLog () {
        $log.info( 'rskEscalationDomain ', AP.get( this ) );
    }

    static factory() {
        return new rskEscalationDomain();
    }
}

export default rskEscalationDomain;