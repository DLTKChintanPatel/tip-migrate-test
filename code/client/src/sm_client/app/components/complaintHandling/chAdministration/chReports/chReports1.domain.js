// LINT_TAG FB39DF34831A4374D5EB447587A0E6827ED9B5D265B91884960E106243CE9E72
'use strict';
import $log from 'hlog';

const CH = new WeakMap();
class chReportsDomain {
    constructor () {
        CH.set( this, {} );
        this.mapSource = [];
    }

    clear () {
        CH.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'chReportsDomain ', CH.get( this ) );
    }

    static factory() {
        return new chReportsDomain();
    }
}


export default  chReportsDomain;

