// LINT_TAG C4F6CA0111896A37971A529299F756BDABC75FF4A0E3238E1CE436D32105B42D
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
