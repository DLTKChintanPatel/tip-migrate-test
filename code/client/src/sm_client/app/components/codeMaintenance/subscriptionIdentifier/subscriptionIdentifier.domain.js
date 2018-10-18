// LINT_TAG B0F0C1674CF77CF9E42EC27766810659461C0A1C37597CD5ADF33387FFFA5F39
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
