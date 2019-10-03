// LINT_TAG B4E01959A37BBF347E57E7A13C578D39FD7EA8D03F297B10D83E91606ABAB1CB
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
    }

    dumpToLog() {
        $log.info('assetFamilyDomain ', AP.get(this));
    }

    static factory() {
        return new AssetFamilyDomain();
    }
}

export default AssetFamilyDomain;