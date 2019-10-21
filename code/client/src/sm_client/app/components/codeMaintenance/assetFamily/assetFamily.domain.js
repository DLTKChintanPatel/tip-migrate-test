// LINT_TAG 404E3BEFFE781E3B0DD7110F00AFAFBE27525C20B159089E75E126EBCDDA13E8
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