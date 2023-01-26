import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { SupplierRestrictionObj } from "../../types/tipBasicTypes";
import { QueryBuilderQueryType } from "../tipBasicComponents/query-builder/query-builder.types";

export type AuditProcessDomainEventType = "AM_RECORD_SAVE" | "AM_RELOAD" | "AM_RECORD_CHANGED" 
    | "AM_INITIATE" | "AM_PREVIEW" | "AM_REASSIGN" | "AM_GENERATE_CA" | "AM_OFFLINE_AUDIT" 
    | "AM_COMPLETE";

const AP = new WeakMap();
@Injectable({
    providedIn: 'root'
})
export class AuditProcessDomain extends EventQueueService<AuditProcessDomainEventType, any> implements DomainInterface {
    businessUnit: string;
    isBuIndependent: boolean;
    locationCodes: any[];
    fracasIdentifierList: any[];
    factoryCodes: any[];
    defaultContacts: any[];
    currentAuditRecordIndex: number;
    lockedSn: number;
    amPwadmin: any;
    query: any;
    caRequired: boolean;
    auditCriteriaAndDetails: any;
    recordChanged: boolean;
    auditResults: any[];
    currentGridResults: any[];
    auditListGridState: string;
    auditTypeListGridState: string;
    auditIdentificationTabParams: string;
    auditResultsTabParams: string;
    selectedListRow: any;
    amType: any;
    isFromUIConfiguration: boolean;
    mapSource: any[];
    allAttachmentBarSettings: any[];
    supplierRestrictionObj: SupplierRestrictionObj;
    isAuditReadOnly: boolean;
    hasEdit: boolean;
    userHasViewAccessAmType: boolean;
    lockedByOther: any;
    recordLockStatusMessage: any;
    amRecord: any;
    stateToReturn: any;
    lastQuery: QueryBuilderQueryType;
    qfQuery: QueryBuilderQueryType;
    
    constructor() {
        super();
        this.clearAndInitiate();
        this.locationCodes = [];
        this.fracasIdentifierList = [];
        this.factoryCodes = [];
        this.defaultContacts = [];
        this.currentAuditRecordIndex = 0;
        this.lockedSn = 0;
        this.amPwadmin = null;
        this.query = "";
        this.caRequired = false;
        this.auditCriteriaAndDetails = null;
        this.recordChanged = false;
    }
    
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear() {
        
    }

    clearAndInitiate() {
        this.auditResults = [];
        this.currentGridResults = [];
        this.auditListGridState = "";
        this.auditTypeListGridState = "";
        this.auditIdentificationTabParams = "";
        this.auditResultsTabParams = "";
        this.selectedListRow = null;
        this.amType = [];
        this.isFromUIConfiguration = false;
        this.mapSource = [];
        this.auditCriteriaAndDetails = null;
        this.allAttachmentBarSettings = [];
    }

    setCurrentGridResults(results) {
        this.currentGridResults = results;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setQuery(params) {
        this.query = params;
    }

    getQuery() {
        return this.query;
    }

    getAmPwadmin() {
        return this.amPwadmin;
    }

    setAmPwadmin(amPwadmin) {
        this.amPwadmin = amPwadmin;
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }
    setSelectedListRow(selectedListRow) {
        this.selectedListRow = selectedListRow;
    }

    setAuditList(auditList) {
        this.auditResults = auditList;
    }

    getAuditList() {
        return this.auditResults;
    }

    setAuditListState(state) {
        this.auditListGridState = state;
    }

    setAuditTypeListState(state) {
        this.auditTypeListGridState = state;
    }

    getAuditListState() {
        return this.auditListGridState;
    }

    getAuditTypeListState() {
        return this.auditTypeListGridState;
    }

    setAuditIdentificationParams(params) {
        this.auditIdentificationTabParams = params;
    }
    
    getAuditIdentificationParams() {
        return this.auditIdentificationTabParams;
    }

    setAuditResultsParams(params) {
        AP.set(this, params);
    }

    getAuditResultsParams() {
        return AP.get(this);
    }

    setAmType(type) {
        this.amType = type;
    }

    getAmType() {
        return this.amType;
    }
}