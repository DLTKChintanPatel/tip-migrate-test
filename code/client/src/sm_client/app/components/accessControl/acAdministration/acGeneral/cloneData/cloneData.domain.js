// LINT_TAG BEF508C0A121562CC0931547CB6F8703BE3CE410568D1F1151D2BE18A2E18C38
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