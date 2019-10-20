// LINT_TAG 11F7D6B58A4AA9907513BF957596154A5F4F546E835FED71639CD6C361081990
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