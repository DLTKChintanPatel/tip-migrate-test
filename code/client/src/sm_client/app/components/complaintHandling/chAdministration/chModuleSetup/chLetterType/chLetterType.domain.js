// LINT_TAG 35909CA221B6B34E2E0863C4C20B8877955611891699956F0642004B83F652C2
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
