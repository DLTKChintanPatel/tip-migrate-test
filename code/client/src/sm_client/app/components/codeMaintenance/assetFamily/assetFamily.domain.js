// LINT_TAG 68872D5018D333FA4386D87ABE83159B95FA412EE84FEE06300AF0D17AE11F4A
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