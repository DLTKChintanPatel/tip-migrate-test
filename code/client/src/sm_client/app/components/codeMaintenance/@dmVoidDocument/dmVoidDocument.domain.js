// LINT_TAG FCD437CE9A95CF5290F85C3089B3539B43C28BD972DEA0F2D5D7E1C829627CE6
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