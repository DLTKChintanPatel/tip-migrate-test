// LINT_TAG A786525388E137ABA836389627B8F7EBCB6C4D6C04E8F0197044AB91C8A1F3D2
'use strict';
import $log from 'hlog';

const SA = new WeakMap();
class SampleAdjustDomain {
    constructor () {
        this.clear();
    }

    clear () {
        SA.set(this, {});
        this.viewOnly = false;
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.autoLevelListData = [];
        this.currentRecordIndex = 0;
        this.currentRecord = {};
        this.query = {};
    }

    dumpToLog () {
        $log.info( 'sampleAdjustDomain ', SA.get( this ) );
    }

    static factory () {
        return new SampleAdjustDomain();
    }
}

export default SampleAdjustDomain;