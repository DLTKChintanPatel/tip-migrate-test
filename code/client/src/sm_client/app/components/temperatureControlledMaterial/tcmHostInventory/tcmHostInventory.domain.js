// LINT_TAG DC8DCB23411BF2805FAB50077113BEFBE8ADEA89717BC95479AFC30D4E0130E4
'use strict';

class TcmHostInventoryDomain {
    constructor() {
        this.activate();
    }

    activate() {
        this.tcmHostInventoryGridData = [];
        this.currentHostInventoryGridData = [];
        this.currentSelectedRecord = null;
        this.currentRecordedIndex = -1;
    }

    static factory() {
        return new TcmHostInventoryDomain();
    }
}

export default TcmHostInventoryDomain;