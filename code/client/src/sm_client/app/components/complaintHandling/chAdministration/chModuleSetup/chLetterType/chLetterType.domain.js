// LINT_TAG B36D132ACBE5D8EEC3FD5BAA8EB0D666C0DAA80D820D7C43CE230E0F629B0ACD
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
