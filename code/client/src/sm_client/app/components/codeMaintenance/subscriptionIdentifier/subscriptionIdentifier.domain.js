// LINT_TAG D6AD8AC644C5E510D8C3A17E4302D78947C4A8DAF604692836F9ECDB9FD0C812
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
