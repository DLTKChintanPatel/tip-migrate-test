// LINT_TAG 1F32909019AA8977A18B199F9FE536556BF8584A0C7723CE6B7D97601CA35DBB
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
