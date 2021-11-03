// LINT_TAG 45286C55F23008673A52E24424B11F646FEF4D64B1C6D211CB84CBEE709B05B2
'use strict';

const AP = new WeakMap();

class ConsumableTransactionDomain {
    constructor() {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.header = {};
        this.gtSetup = {};
        this.clearTab();
    }

    clearTab() {
        this.info = {};
        this.recordEdited = false;
        this.stateChanging = false;
        this.originalGridData = [];
        this.gridDataResults = [];
        this.currentSelectedRecord = null;
    }

    static factory() {
        return new ConsumableTransactionDomain();
    }
}

export default ConsumableTransactionDomain;