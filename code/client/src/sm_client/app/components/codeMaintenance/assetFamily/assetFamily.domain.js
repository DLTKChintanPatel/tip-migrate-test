// LINT_TAG 700BEA12A576E554B6FAB124FEE83A270B853B3C25122C853CE0697413AC915C
'use strict';

import $log from 'hlog';

const AP = new WeakMap();

class AssetFamilyDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.queryData = {
            "active": true
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.headerAssetFamily = null;
        this.headerAssetFamilyDesc = null;
        this.currentAssetFamilyGridResults = [];
        this.canMoveFirst = true;
        this.canMoveLast = true;
    }

    dumpToLog() {
        $log.info('assetFamilyDomain ', AP.get(this));
    }

    static factory() {
        return new AssetFamilyDomain();
    }
}

export default AssetFamilyDomain;