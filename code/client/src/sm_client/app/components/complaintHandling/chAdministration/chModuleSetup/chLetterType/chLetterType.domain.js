// LINT_TAG 17F2E4DFECF3E6815AF31042E15BDD7440FF08DA38A75D23DD573A4B918E38EF
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ChLetterTypeDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.modifiedRecord = {};
        this.currentChLetterTypeGridResults = [];
        this.loadIntroductionMemo = false;
        this.loadClosingMemo = false;
        this.modifiedIntroductionText = '';
        this.modifiedClosingText = '';
        this.originalIntroductionText = '';
        this.originalClosingText = '';
        this.loadGrid = true;
    }

    dumpToLog() {
        $log.info('chLetterTypeDomain ', AP.get(this));
    }

    static factory() {
        return new ChLetterTypeDomain();
    }
}

export default ChLetterTypeDomain;
