// LINT_TAG B105916A45C10672143B268B964C73294AE3862A0B431B30FF3F591BAF985B19
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SupplierMasterDomain {
    constructor() {
        AP.set(this, {});
        this.smResults = {};
        this.smRecords = {};
        this.smPwadmin = {};
        this.dmPwadmin = {};
        this.supplierList = [];
        this.query = "";
        this.siteCodes = null;
        this.currentSiteCode = null;
        this.smRatingHistory = {};
        this.supplierSelected = true;
        this.supplierReadOnly = false;
        this.rwChange = false;
        this.dataEdited = false;
        this.isCreating = false;
    }

    setSupplierList(supplierList) {
        this.supplierList = supplierList;
    }

    getSupplierList() {
        return this.supplierList;
    }

    setSupplierSelected(value) {
        this.supplierSelected = value;
    }

    getSupplierSelected() {
        return this.supplierSelected;
    }

    setSupplierReadOnly(val) {
        if ( this.supplierReadOnly != val ) {
            this.rwChange = true;
        } else {
            this.rwChange = false;
        }
        this.supplierReadOnly = val;
    }

    getSupplierReadOnly() {
        return this.supplierReadOnly;
    }

    clear() {
        AP.set(this, {});
        this.setSMList({});
        this.setDomainData({});
        this.setSmRatingHistory({});
    }

    dumpToLog() {
        $log.info('apDomain ', AP.get(this));
    }

    setSmPwadmin(smPwadmin) {
        this.smPwadmin = smPwadmin;
    }

    getSmPwadmin() {
        return this.smPwadmin;
    }

    setSMList(smList) {
        this.smResults = smList;
    }

    getSMList() {
        return this.smResults;
    }

    setDomainData(result) {
        this.smRecords = result;
    }

    setSmType(smType) {
        this.smRecords.smTypes = smType;
    }

    getDomainData() {
        return this.smRecords;
    }

    setSmRecord(smRecord) {
        if (!this.smRecords) {
            this.smRecords = {};
        }
        this.siteCodes = null;
        this.currentSiteCode = null;
        this.smRecords.smResults = smRecord;
        this.smRatingHistory = {};
    }

    getSmRecord() {
        if (!this.smRecords) {
            this.smRecords = {};
        }
        return this.smRecords.smResults;
    }

    setQuery(query) {
        this.query = query;
    }

    getQuery() {
        return this.query;
    }

    getSiteCodeList() {
        return this.siteCodes;
    }

    setSiteCodeList(siteCodes) {
        this.siteCodes = siteCodes;
    }

    getCurrentSiteCode() {
        return this.currentSiteCode;
    }

    setCurrentSiteCode(currentSiteCode) {
        this.currentSiteCode = currentSiteCode;
    }

    setSmRatingHistory(data) {
        this.smRatingHistory = data;
    }

    getSmRatingHistory() {
        return this.smRatingHistory;
    }

    getCurrentSupplier() {
        return this.currentSupplier;
    }

    setCurrentSupplier(currentSupplier) {
        this.currentSupplier = angular.copy(currentSupplier);
        this.setCurrentSupplierNumber(this.currentSupplier.supplier);
        this.setSupplierBusinessUnit(this.currentSupplier.businessUnit);
    }

    setCurrentSupplierNumber(supplierNumber) {
        this.currentSupplierNumber = supplierNumber;
        $log.info("currentSupplierNumber: " + this.currentSupplierNumber);
    }

    getCurrentSupplierNumber() {
        return this.currentSupplierNumber;
    }

    setSupplierBusinessUnit(bu) {
        this.supplierBusinessUnit = bu;
        $log.info("supplierBusinessUnit: " + this.supplierBusinessUnit);
    }

    getSupplierBusinessUnit() {
        return this.supplierBusinessUnit;
    }

    setDmPwadmin ( dmPwadmin ) {
        this.dmPwadmin = dmPwadmin;
    }

    getDmPwadmin () {
        return this.dmPwadmin;
    }

    saveCancel () {
        this.dataEdited = false;
        this.isCreating = false;
    }

    static factory () {
        return new SupplierMasterDomain();
    }
}

export default SupplierMasterDomain;