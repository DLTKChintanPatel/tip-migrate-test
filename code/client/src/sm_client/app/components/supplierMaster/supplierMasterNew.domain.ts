// LINT_TAG 2137DC00FF9150BA3A543D3EAE49D8085009B2D28E7DAF8A6B6A2EF2C6EDA87D
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import lodash from 'lodash';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { DmPwadmin } from '../../common/dataservice/domain/dmPwadmin.model';
import { GVendorSites } from '../../common/dataservice/domain/gVendorSites.model';
import { SrPwadmin } from '../../common/dataservice/domain/srPwadmin.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from '../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { QueryBuilderQueryType } from '../tipBasicComponents/query-builder/query-builder.types';
import { TipAttachmentBarComponent } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
const AP = new WeakMap();
export type SmDomainEvents = "DELETE_DATA" | "SET_WARNING_MESS" | "SR_RECORD_CANCEL" | "SR_RECORD_CREATE" | "CREATE_SM" | "SR_RECORD_SAVE" | "SUPPLIER_CHANGED" | "MAKE_SCREEN_VIEW_ONLY"| "PROCESS_TO_NEXT_STATUS" | 'SITE_CODE_CHANGED';

export interface GVendorSitesExt extends GVendorSites {
    supplier?: string;
}
@Injectable({
    providedIn: 'root',
})
export class SupplierMasterDomainNew extends EventQueueService<SmDomainEvents,any> implements DomainInterface {

    smResults: any;
    smRecords: any;
    smPwadmin: SrPwadmin;
    dmPwadmin: DmPwadmin;
    supplierList: any[];
    query: string;
    siteCodes: any;
    currentSiteCode: any;
    smRatingHistory: any;
    supplierSelected: boolean;
    supplierReadOnly: boolean;
    rwChange: boolean;
    dataEdited: boolean;
    currentGridResults: any[];
    isCreating: boolean;
    srSetup: any;
    // TODO: remove allAttachmentBarSettings
    allAttachmentBarSettings: any[];
    originalSrSetup: any;
    selectedSrCategoryForNewSmRecord: any;
    currentSupplier: any;
    currentSupplierNumber: any;
    supplierBusinessUnit: any;
    accessMap: any;
    userData: any;
    userHasEditAccess: boolean;
    fromSn: string;
    doneReturn: string;
    currentRecordIndex: number;
    suppliers: any[];
    viewOnly: boolean;
    qfQuery: QueryBuilderQueryType;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();


    constructor() {
        super();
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
        this.currentGridResults = [];
        this.srSetup = {};
        this.allAttachmentBarSettings = [];
        this.allAttachmentBarComponents = [];
        this.originalSrSetup = {};
        this.selectedSrCategoryForNewSmRecord = null;
        this.currentSupplier = {};
        this.accessMap = {};
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData)
    }
    
    setUserData(userData: any) {
        this.userData = userData;
    }    
    
    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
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

    setSmPwadmin(smPwadmin: SrPwadmin) {
        this.smPwadmin = smPwadmin;
    }

    getSmPwadmin(): SrPwadmin {
        return this.smPwadmin;
    }

    setSMList(smList): void {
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
        this.currentSupplier = currentSupplier;
        if (this.currentSupplier) {
            this.setCurrentSupplierNumber(this.currentSupplier.supplier);
            this.setSupplierBusinessUnit(this.currentSupplier.businessUnit);
            this.setCurrentSiteCode(this.currentSupplier.siteCode);
        }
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

    setDmPwadmin ( dmPwadmin: DmPwadmin ) {
        this.dmPwadmin = dmPwadmin;
    }

    getDmPwadmin (): DmPwadmin {
        return this.dmPwadmin;
    }

    saveCancel (): void {
        this.dataEdited = false;
        this.isCreating = false;
    }

    setSrSetup(srSetup) {
        this.srSetup = srSetup;
        if (!this.isCreating) {
            this.setOriginalSrSetup(srSetup);
        }
    }

    getSrSetup() {
        return this.srSetup;
    }

    setOriginalSrSetup(srSetup) {
        this.originalSrSetup = lodash.cloneDeep(srSetup);
    }

    getOriginalSrSetup() {
        return this.originalSrSetup;
    }

}


