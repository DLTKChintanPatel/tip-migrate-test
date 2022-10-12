// LINT_TAG DE0C82140C600C8C4A9CC78D5A8CB57CAC20F0B68CB4FBFB4E3758B2B62CAECD
'use strict';

class TcmHostInventoryDomain {
    constructor() {
        this.activate();
    }

    activate() {
        this.tcmHostInventoryGridData = [];
        this.currentTcmHostInventoryGridData = [];
        this.currentSelectedRecord = {};
        this.currentSelectedIndex = -1;
    }

    static factory() {
        return new TcmHostInventoryDomain();
    }
}

export default TcmHostInventoryDomain;