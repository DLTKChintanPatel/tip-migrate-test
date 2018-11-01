// LINT_TAG 55983026EBB12804FFD6F8B1B0BF9CCEFD85031B67C71CE4CBCF63DBEDBAE03E
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ReceivingInspectionDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        // List Tab
        this.receivingInspectionListData = [];
        this.currentReceivingInspectionGridResults = [];
        this.currentRIIndex = 0;
        this.firstRILoad = false;
        this.currentSelectedRI = {};

        // Identification tab
        this.RIIdentDeliveryDateDetailListData = [];
        
        // Criteria Tab
        this.RICriteriaListData = [];
        this.currentSelectedRICriteria = {};
        this.currentRICriteriaGridResults = [];
        this.firstRICriteriaLoad = false;
        this.currentRICriteriaIndex = 0;
    }

    dumpToLog () {
        $log.info( 'receivingInspectionDomain ', AP.get( this ) );
    }   

    static factory () {
        return new ReceivingInspectionDomain();
    }
}

export default ReceivingInspectionDomain;