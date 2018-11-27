// LINT_TAG E89ADA2466CB8AD32DDCA49D8AA7B60BEBB48AFC56B11CF2A5C95F8031259CA0
'use strict';
import $log from 'hlog';

const NCV = new WeakMap();
class DMVoidDocumentDomain {
    constructor () {
        NCV.set( this, {} );
        $log.info("DMVoidDocumentDomain");

        this.voidGridData = [];
        this.currentVoidRecord = {};
        this.currentVoidIndex = -1;
        
    }

    static factory () {
        return new DMVoidDocumentDomain();
    }
}

export default DMVoidDocumentDomain;