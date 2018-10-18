// LINT_TAG ECE1C563520E9F1DB020EF155B5C091C5CCD75F667F7A9D281808EF57037CFBF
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
