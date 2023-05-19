// LINT_TAG 2137DC00FF9150BA3A543D3EAE49D8085009B2D28E7DAF8A6B6A2EF2C6EDA87D
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import lodash from 'lodash';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { DmPwadmin } from '../../common/dataservice/domain/dmPwadmin.model';
import { GVendorSites } from '../../common/dataservice/domain/gVendorSites.model';
import { SrPwadmin } from '../../common/dataservice/domain/srPwadmin.model';
import { SrSetup } from '../../common/dataservice/domain/srSetup.model';
import { SupplierListResultDTO } from '../../common/dataservice/dto/supplierListResultDTO.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from '../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { QueryBuilderQueryType } from '../tipBasicComponents/query-builder/query-builder.types';
import { TipAttachmentBarComponent } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
const AP = new WeakMap();
export type SmDomainEvents = "DELETE_DATA" | "SET_WARNING_MESS" | "SR_RECORD_CANCEL" | "SR_RECORD_CREATE" | "CREATE_SM" | "SR_RECORD_SAVE" | "SUPPLIER_CHANGED" | "MAKE_SCREEN_VIEW_ONLY"| "PROCESS_TO_NEXT_STATUS" | 'SITE_CODE_CHANGED';

export interface SupplierListResultDTOExt extends SupplierListResultDTO {
    smTypes?: string;
    smResults?: any;
    comments?: string;
}
export interface GVendorSitesExt extends GVendorSites {
    supplier?: string;
}
@Injectable({
    providedIn: 'root',
})
export class SupplierMasterDomainNew extends EventQueueService<SmDomainEvents,any> implements DomainInterface {

    smResults: any;
    smRecords: SupplierListResultDTOExt;
    smPwadmin: SrPwadmin;
    dmPwadmin: DmPwadmin;
    supplierList: SupplierListResultDTO[];
    query: string;
    siteCodes: string[];
    currentSiteCode: string;
    smRatingHistory: any;
    supplierSelected: boolean;
    supplierReadOnly: boolean;
    rwChange: boolean;
    dataEdited: boolean;
    currentGridResults: SupplierListResultDTO[];
    isCreating: boolean;
    srSetup: SrSetup;
    // TODO: remove allAttachmentBarSettings
    allAttachmentBarSettings: any[];
    originalSrSetup: SrSetup;
    selectedSrCategoryForNewSmRecord: SrSetup;
    currentSupplier: SupplierListResultDTOExt;
    currentSupplierNumber: string;
    supplierBusinessUnit: string;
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

    getSupplierList(): SupplierListResultDTO[] {
        return this.supplierList;
    }

    setSupplierSelected(value: boolean): void {
        this.supplierSelected = value;
    }

    getSupplierSelected(): boolean {
        return this.supplierSelected;
    }

    setSupplierReadOnly(val: boolean): void {
        if ( this.supplierReadOnly != val ) {
            this.rwChange = true;
        } else {
            this.rwChange = false;
        }
        this.supplierReadOnly = val;
    }

    getSupplierReadOnly(): boolean {
        return this.supplierReadOnly;
    }

    clear(): void {
        AP.set(this, {});
        this.setSMList({});
        this.setDomainData({});
    }

    dumpToLog(): void {
        $log.info('apDomain ', AP.get(this));
    }

    setSmPwadmin(smPwadmin: SrPwadmin): void {
        this.smPwadmin = smPwadmin;
    }

    getSmPwadmin(): SrPwadmin {
        return this.smPwadmin;
    }

    setSMList(smList): void {
        this.smResults = smList;
    }

    setDomainData(result: SupplierListResultDTOExt): void {
        this.smRecords = result;
    }

    getDomainData(): SupplierListResultDTOExt {
        return this.smRecords;
    }

    setSmRecord(smRecord: SupplierListResultDTOExt): void {
        if (!this.smRecords) {
            this.smRecords = {};
        }
        this.siteCodes = null;
        this.currentSiteCode = null;
        let smRecordWithoutCircularSmResults = lodash.cloneDeep(smRecord);
        smRecordWithoutCircularSmResults.smResults = {};
        this.smRecords.smResults = smRecordWithoutCircularSmResults;
        this.smRatingHistory = {};
    }

    getSmRecord(): any {
        if (!this.smRecords) {
            this.smRecords = {};
        }
        return this.smRecords.smResults;
    }

    setQuery(query: string): void {
        this.query = query;
    }

    getQuery(): string {
        return this.query;
    }

    getSiteCodeList(): string[] {
        return this.siteCodes;
    }

    setSiteCodeList(siteCodes: string[]) {
        this.siteCodes = siteCodes;
    }

    getCurrentSiteCode(): string {
        return this.currentSiteCode;
    }

    setCurrentSiteCode(currentSiteCode: string): void {
        this.currentSiteCode = currentSiteCode;
    }

    getCurrentSupplier(): SupplierListResultDTOExt {
        return this.currentSupplier;
    }

    setCurrentSupplier(currentSupplier: SupplierListResultDTOExt) {
        this.currentSupplier = currentSupplier;
        if (this.currentSupplier) {
            this.setCurrentSupplierNumber(this.currentSupplier.supplier);
            this.setSupplierBusinessUnit(this.currentSupplier.businessUnit);
            this.setCurrentSiteCode(this.currentSupplier.siteCode);
        }
    }

    setCurrentSupplierNumber(supplierNumber: string): void {
        this.currentSupplierNumber = supplierNumber;
        $log.info("currentSupplierNumber: " + this.currentSupplierNumber);
    }

    getCurrentSupplierNumber(): string {
        return this.currentSupplierNumber;
    }

    setSupplierBusinessUnit(bu: string): void {
        this.supplierBusinessUnit = bu;
        $log.info("supplierBusinessUnit: " + this.supplierBusinessUnit);
    }

    getSupplierBusinessUnit(): string {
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

    getSrSetup(): SrSetup {
        return this.srSetup;
    }

    setOriginalSrSetup(srSetup: SrSetup): void {
        this.originalSrSetup = lodash.cloneDeep(srSetup);
    }

    getOriginalSrSetup(): SrSetup {
        return this.originalSrSetup;
    }

}


