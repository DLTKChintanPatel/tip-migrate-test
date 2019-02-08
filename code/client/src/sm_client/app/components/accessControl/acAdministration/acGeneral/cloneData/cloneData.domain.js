// LINT_TAG 25BFE7C5026DE9C6643490EED1FF8AD430D3C7376BA1507F71FAA5A9CEFA2D2C
'use strict';
const AP = new WeakMap();
class cloneDataDomain{
    constructor(){
    }

    dumpToLog () {
        $log.info( 'cloneDataDomain ', AP.get( this ) );
    }

    static factory() {
        return new cloneDataDomain();
    }
}

export default cloneDataDomain;