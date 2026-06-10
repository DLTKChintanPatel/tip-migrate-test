'use strict';
import { Injectable } from '@angular/core';
import * as lodash from 'lodash';
import { DmPwadmin } from 'src/sm_client/app/common/dataservice/domain/dmPwadmin.model';
import { GVendorSites } from 'src/sm_client/app/common/dataservice/domain/gVendorSites.model';
import { SrPwadmin } from 'src/sm_client/app/common/dataservice/domain/srPwadmin.model';
import { SrSetup } from 'src/sm_client/app/common/dataservice/domain/srSetup.model';
import { SupplierListResultDTO } from 'src/sm_client/app/common/dataservice/dto/supplierListResultDTO.model';
import { QueryBuilderQueryType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { PaginatedGridDomain } from 'src/sm_client/app/components/tipBasicComponents/grid/paginatedGrid.domain';
import { UserData } from 'src/sm_client/app/common/user/user';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";
export type SmDomainEvents = "SET_WARNING_MESS" | "SR_RECORD_CANCEL" | "SR_RECORD_CREATE" | "CREATE_SM" | "SR_RECORD_SAVE"
    | "SUPPLIER_CHANGED" | "MAKE_SCREEN_VIEW_ONLY"| "PROCESS_TO_NEXT_STATUS" | 'SITE_CODE_CHANGED';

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
export class SupplierMasterDomainNew extends PaginatedGridDomain<SupplierListResultDTO, SmDomainEvents> implements DomainInterface {
    smResults: any;
    smRecords: SupplierListResultDTOExt;
    smPwadmin: SrPwadmin;
    dmPwadmin: DmPwadmin;
    lastQuery: QueryBuilderQueryType;
    currentSiteCode: string;
    supplierSelected: boolean;
    supplierReadOnly: boolean;
    rwChange: boolean;
    dataEdited: boolean;
    isCreating: boolean;
    srSetup: SrSetup;
    originalSrSetup: SrSetup;
    selectedSrCategoryForNewSmRecord: SrSetup;
    currentSupplier: SupplierListResultDTOExt;
    currentSupplierNumber: string;
    supplierBusinessUnit: string;
    accessMap: {[key: string]: string};
    userData: UserData;
    userHasEditAccess: boolean;
    fromSn: string;
    doneReturn: string;
    viewOnly: boolean;
    qfQuery: QueryBuilderQueryType;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    allAttachmentBarSettings: TipAttachmentSettings[];
    private readonly KEY_NAME = 'compositeKey';

    constructor() {
        super();
        this.clear();
        this.accessMap = {};
    }

    clear(): void {
		this.initGridStateInfo();
        this.smResults = {};
        this.smRecords = {};
        this.smPwadmin = {};
        this.dmPwadmin = {};
        this.lastQuery = {};
        this.currentSiteCode = null;
        this.supplierSelected = true;
        this.supplierReadOnly = false;
        this.rwChange = false;
        this.dataEdited = false;
        this.isCreating = false;
        this.srSetup = {};
        this.allAttachmentBarComponents = [];
        this.allAttachmentBarSettings = [];
        this.originalSrSetup = {};
        this.selectedSrCategoryForNewSmRecord = null;
        this.currentSupplier = {};
    }

	initGridStateInfo() {
		this.resetGridStateInfo(this.getKeyName());
    }

    getKeyName(): string {
        return this.KEY_NAME;
    }

    onBusinessUnitUpdated(userData: UserData) {
        this.setUserData(userData)
    }
    
    setUserData(userData: UserData) {
        this.userData = userData;
    }    
    
    shouldClear(userData: UserData): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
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
        this.currentSiteCode = null;
        let smRecordWithoutCircularSmResults = lodash.cloneDeep(smRecord);
        smRecordWithoutCircularSmResults.smResults = {};
        this.smRecords.smResults = smRecordWithoutCircularSmResults;
    }

    getSmRecord(): any {
        if (!this.smRecords) {
            this.smRecords = {};
        }
        return this.smRecords.smResults;
    }

    setQuery(query: QueryBuilderQueryType): void {
        this.lastQuery = query;
    }

    getQuery(): QueryBuilderQueryType {
        return this.lastQuery;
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
        this.setCurrentSupplierNumber(this.currentSupplier?.supplier);
        this.setSupplierBusinessUnit(this.currentSupplier?.businessUnit);
        this.setCurrentSiteCode(this.currentSupplier?.siteCode);
    }

    setCurrentSupplierNumber(supplierNumber: string): void {
        this.currentSupplierNumber = supplierNumber;
        // TODO: Fix hlog usage - $log.info("currentSupplierNumber: " + this.currentSupplierNumber);
    }

    getCurrentSupplierNumber(): string {
        return this.currentSupplierNumber;
    }

    setSupplierBusinessUnit(bu: string): void {
        this.supplierBusinessUnit = bu;
        // TODO: Fix hlog usage - $log.info("supplierBusinessUnit: " + this.supplierBusinessUnit);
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

