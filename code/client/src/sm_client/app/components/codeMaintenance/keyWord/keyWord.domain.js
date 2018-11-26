// LINT_TAG 8162F5452D91568BDF252AA79E75A92E251AB60E4F4FAC15FDB3EC07055B47DD
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class KeywordDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.includeChild = false;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentKeywordGridResults = [];
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'keywordDomain ', AP.get( this ) );
    }

    static factory () {
        return new KeywordDomain();
    }
}

export default KeywordDomain;
