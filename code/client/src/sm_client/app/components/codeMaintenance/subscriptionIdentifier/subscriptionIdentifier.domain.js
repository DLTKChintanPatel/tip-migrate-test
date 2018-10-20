// LINT_TAG 2508CC2F057F8B60CF987219A3FA50AF45DAFD51FEA33B5AAE97C5A6E32F37D1
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SubscriptionIdentifierDomain {
    constructor() {
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.active = true;
        this.includeChild = false;
        this.queryData = {};
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentSubscriptionIdentifierGridResults = [];
    }

    dumpToLog() {
        $log.info('subscriptionIdentifierDomain ', AP.get(this));
    }

    static factory() {
        return new SubscriptionIdentifierDomain();
    }
}

export default SubscriptionIdentifierDomain;
