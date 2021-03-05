// LINT_TAG 974C8B8BE6B485FC535EC527DCE760F59641B7C5AF1BE5C2231C4E8A22C89D4C
'use strict';
import $log from 'hlog';

const NCV = new WeakMap();
class NcVoidDomain {
    constructor () {
        NCV.set( this, {} );
        $log.info("NcVoidDomain");

        this.voidGridData = [];
        this.currentVoidRecord = {};
        this.currentVoidIndex = -1;
        this.originalGridData = [];
    }

    static factory () {
        return new NcVoidDomain();
    }
}

export default NcVoidDomain;