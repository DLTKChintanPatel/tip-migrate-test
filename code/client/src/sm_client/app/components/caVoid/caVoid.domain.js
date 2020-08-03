// LINT_TAG E0DB580149DB9D6012AC392C4BB9B626F05B3E8AF73F9B71125484914F542A5B
'use strict';
import $log from 'hlog';

const CAV = new WeakMap();
class CaVoidDomain {
    constructor () {
        CAV.set( this, {} );
        $log.info("CaVoidDomain");

        this.voidGridData = [];
        this.currentGridResults = [];
        this.currentVoidRecord = {};
        this.currentVoidIndex = -1;
    }

    static factory () {
        return new CaVoidDomain();
    }
}

export default CaVoidDomain;