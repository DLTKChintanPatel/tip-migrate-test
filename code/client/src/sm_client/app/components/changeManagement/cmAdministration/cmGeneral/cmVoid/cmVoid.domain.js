// LINT_TAG 1229302443A50837CA99EBC2D6DDB4CC65D1D5194E75E33306455A1C7245733E
'use strict';
import $log from 'hlog';

const CmV = new WeakMap();
class CmVoidDomain {
    constructor () {
        CmV.set( this, {} );
        $log.info("CmVoidDomain");
        this.readOnly = false;
        this.clear();
    }

    clear() {
        this.voidGridData = [];
        this.currentGridResults = [];
        this.currentVoidRecord = {};
        this.currentVoidIndex = -1;
        this.query = null;
        this.firstCmVoidLoad = false;
        this.gridSettings = {};
    }

    static factory () {
        return new CmVoidDomain();
    }
}

export default CmVoidDomain;