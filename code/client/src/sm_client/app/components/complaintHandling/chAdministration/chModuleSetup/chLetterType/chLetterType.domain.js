// LINT_TAG 7D7715C9A735D4993A596DC0CE9B1420F9D2C5673D7170A1EB1EB2B18AF869EE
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
