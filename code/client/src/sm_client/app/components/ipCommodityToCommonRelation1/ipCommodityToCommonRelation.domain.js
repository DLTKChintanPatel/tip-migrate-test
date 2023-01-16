// LINT_TAG D4232759956CF825FCBE1617A8DA25085B8F1D085474292F4C53E09A53FDF617
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class IpCommodityToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();

        this.newQueryExecuted = false;

        this.queryObj = {};
        this.commodityCodeGridData = [];
        this.currentSelectedCommodityRecord = {};
        this.currentRecordIndex = 0;
        this.currentCommodityRecordIndex = 0;
        this.currentCommodityCodeGridResults = [];
        this.usingChildren = false;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'IpCommodityToCommonRelationDomain ', AP.get( this ) );
    }

    static factory () {
        return new IpCommodityToCommonRelationDomain();
    }
}

export default IpCommodityToCommonRelationDomain;