'use strict';
import $log from 'hlog';

const NCV = new WeakMap();
class NcVoidDomain {
    constructor () {
        NCV.set( this, {} );
        $log.info("NcVoidDomain");
        
    }

    static factory () {
        return new NcVoidDomain();
    }
}

export default NcVoidDomain;