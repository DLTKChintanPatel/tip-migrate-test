// LINT_TAG C61829D0CAA4E649354440258C35173B2D04F797BC7B5CEDAA80A914657FBE1F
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
        this.outInfo = {};
        this.recordEdited = false;
        this.stateChanging = false;
        this.originalGridData = [];
        this.gridDataResults = [];
    }

    clearTab() {

    }

    static factory() {
        return new ConsumableTransactionDomain();
    }
}

export default ConsumableTransactionDomain;