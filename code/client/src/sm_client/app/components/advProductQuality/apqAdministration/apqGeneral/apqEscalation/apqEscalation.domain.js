// LINT_TAG 6AF81CD87175AB8C76D7295E23D81B1FB993DC609A8607625E45BA3DC1954A64
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class apqEscalationDomain {
    constructor() {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.originalGridData = [];
        this.EscalationList = [];
    }

    dumpToLog () {
        $log.info( 'apqEscalationDomain ', AP.get( this ) );
    }

    static factory() {
        return new apqEscalationDomain();
    }
}

export default apqEscalationDomain;