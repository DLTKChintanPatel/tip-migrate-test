// LINT_TAG 151E02B735F1BFA7A1CDD2D4E4161A86DF345B4EBC20EB8695DC1D39F51CE38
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