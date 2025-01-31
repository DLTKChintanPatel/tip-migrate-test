import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { SupplierRestrictionObj } from "../../types/tipBasicTypes";
import { QueryBuilderField, QueryBuilderQueryType } from "../tipBasicComponents/query-builder/query-builder.types";
import { AuditListResultDTO } from "../../common/dataservice/dto/auditListResultDTO.model";
import { AmPwadmin } from "../../common/dataservice/domain/amPwadmin.model";
import DataSource from "devextreme/data/data_source";
import { AuditIdentificationResponseDTO } from "../../common/dataservice/dto/auditIdentificationResponseDTO.model";
import { AmRecordAndDescriptionDTO } from "../../common/dataservice/dto/amRecordAndDescriptionDTO.model";
import { AmType } from "../../common/dataservice/domain/amType.model";
import { BaseInterface } from "../../common/dataservice/domain/baseInterface.model";
import { CriteriaDetailsResponseDTO } from "../../common/dataservice/dto/criteriaDetailsResponseDTO.model";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { SupplierContactDTO } from "../../common/dataservice/dto/supplierContactDTO.model";
import { SavedCriteriaListResponseDTO } from "../../common/dataservice/dto/savedCriteriaListResponseDTO.model";
import { TipAttachmentBarComponent } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { LoadOptions } from "devextreme/data";
import { popupOkClickType, TipPopupComponent } from "../tipBasicComponents/tip-popup/tip-popup.component";
import { TipPaginatedGridStateInfo } from "../tipBasicComponents/grid/grid.types";
import { isObjectNullOrEmpty } from "../../utils/objectUtils";

export type AuditProcessDomainEventType = "AM_RECORD_SAVE" | "AM_RELOAD" | "AM_RECORD_CHANGED" 
    | "AM_INITIATE" | "AM_PREVIEW" | "AM_REASSIGN" | "AM_GENERATE_CA" | "AM_OFFLINE_AUDIT" 
    | "AM_COMPLETE" | "AM_DOWNLOAD_REPORT_ALL_RECORDS_CURR_QUERY" | "RECORD_REFRESHED" | "POP_UP_DATA_OK_CLICKED" | "POP_UP_DATA_CANCEL_CLICKED";


type modifiedType = "amRecord";
export interface AmRecordAndDescriptionDTOModified extends AmRecordAndDescriptionDTO {
    locationCodeList?: string[],
    factoryCodeList?: string[],
    fracasIdentifierList?: string[],
    supplierList?: string[],
    siteCodeList?: string[],
    isObjCommentModified?: string,
    objCommentText?: string,
    isAuditRemarkTextRevised?: string,
    auditRemarksText?: string
}

export interface AuditIdentificationResponseDTOModified extends Omit<AuditIdentificationResponseDTO, modifiedType>, BaseInterface {
    amRecord?: AmRecordAndDescriptionDTOModified
}

const AP = new WeakMap();
@Injectable({
    providedIn: 'root'
})
export class AuditProcessDomain extends EventQueueService<AuditProcessDomainEventType, any> implements DomainInterface {
    sequenceNumber: number;
    revision: number;
    auditStatus: string;
    assignedTo: string;
    auditType: string;
    dateAuditDue: string;
    businessUnit: string;
    isBuIndependent: boolean;
    locationCodes: string[];
    fracasIdentifierList: string[];
    factoryCodes: string[];
    defaultContacts: SupplierContactDTO[];
    currentAuditRecordIndex: number;
    lockedSn: number;
    amPwadmin: AmPwadmin;
    query: QueryBuilderQueryType;
    caRequired: boolean;
    auditCriteriaAndDetails: SavedCriteriaListResponseDTO;
    recordChanged: boolean;
    auditResults: AuditListResultDTO[];
    currentGridResults: AuditListResultDTO[];
    auditListGridState: string;
    auditTypeListGridState: string;
    auditIdentificationTabParams: any;
    auditResultsTabParams: string;
    selectedListRow: AuditListResultDTO;
    amType: AmType;
    isFromUIConfiguration: boolean;
    mapSource: DataSource;
    allAttachmentBarSettings: any[];
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    supplierRestrictionObj: SupplierRestrictionObj;
    isAuditReadOnly: boolean;
    hasEdit: boolean;
    userHasViewAccessAmType: boolean;
    lockedByOther: boolean;
    recordLockStatusMessage: string;
    amRecord: AmRecordAndDescriptionDTOModified;
    stateToReturn: string;
    lastQuery: QueryBuilderQueryType;
    qfQuery: QueryBuilderQueryType;
    ignoreUrl: boolean;
    previewCritDataList: CriteriaDetailsResponseDTO[];
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    addCol: {[key: string]: QueryBuilderField;};
    allSelectedListRows: AuditListResultDTO[];
    auditListGridData: AuditListResultDTO[];
    loadOptions: { [key: string]: string };
    currentPageIndex: number;
    pageSize: number;
    selectedRowKeys: any[] = [];
    lastSelectedRowData: any;
    auditListForDownload: any;
    pageCount: number;
    totalCount: number;
    tipPopupComponent = new LazyLoadedChildHelper<TipPopupComponent>();
    popupOkClickedData: popupOkClickType;
    isRecordRefreshing: boolean = false;

    previousState: string;
    gridStateInfo?: TipPaginatedGridStateInfo;
    allSelectedRecordIndex: number;
    navigationList: any[];
    navigationIndex: number | undefined;
    navigationAcrossPagesFlag: boolean = false;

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
        this.query = {};
        this.caRequired = false;
        this.auditCriteriaAndDetails = null;
        this.recordChanged = false;
        //this.loadOptions = {};
    }
    
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear() {
    }

    clearAndInitiate(clearAddCol: boolean = true) {
        this.auditResults = [];
        this.currentGridResults = [];
        this.auditListGridState = "";
        this.auditTypeListGridState = "";
        this.auditIdentificationTabParams = null;
        this.auditResultsTabParams = "";
        this.selectedListRow = null;
        this.amType = [];
        this.isFromUIConfiguration = false;
        this.mapSource = {} as DataSource;
        this.auditCriteriaAndDetails = null;
        this.allAttachmentBarSettings = [];
        this.amRecord = {};
        // this.loadOptions = {};
        if(clearAddCol) {
            this.addCol = { "active": { 'val': true, 'display': 'ACTIVE' } };
        }
        this.initGridStateInfo();
        this.allSelectedListRows = [];
    }

    initGridStateInfo() {
        const listQueryInitiated = this.gridStateInfo?.listQueryInitiated ?? false;

        if (!this.gridStateInfo || !this.gridStateInfo.shouldUpdateSelectionOnNextLoad 
                || !this.previousState.includes('app.auditprocess') || isObjectNullOrEmpty(this.lastQuery)) {
            this.gridStateInfo = {};
            this.gridStateInfo.selectedRowIndexesInPage = new Map<number, number[]>();
            this.gridStateInfo.pageData = new Map<number, any[]>();
            this.gridStateInfo.selectedRowDataAcrossPages = new Map<number, object>();
            this.gridStateInfo.selectedRowDataAcrossPagesList = [];
            this.gridStateInfo.allSelectedRows = [];
            this.gridStateInfo.listQueryInitiated = listQueryInitiated;
        }
    }

    setCurrentGridResults(results: AuditListResultDTO[]) {
        this.currentGridResults = results;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setQuery(params: QueryBuilderQueryType) {
        this.query = params;
    }

    getQuery() {
        return this.query;
    }

    getAmPwadmin() {
        return this.amPwadmin;
    }

    setAmPwadmin(amPwadmin: AmPwadmin) {
        this.amPwadmin = amPwadmin;
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }
    setSelectedListRow(selectedListRow: AuditListResultDTO) {
        this.selectedListRow = selectedListRow;
        this.gridStateInfo.selectedHeaderRowIndex = this.currentAuditRecordIndex;
     //   this.gridStateInfo.selectedHeaderRowPageIndex = this.currentPageIndex;
    }

    setAuditList(auditList: AuditListResultDTO[]) {
        this.auditResults = auditList;
    }

    getAuditList() {
        return this.auditResults;
    }

    setAuditListState(state: string) {
        this.auditListGridState = state;
    }

    getAuditListState() {
        return this.auditListGridState;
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

    setAmType(type: AmType) {
        this.amType = type;
    }

    getAmType() {
        return this.amType;
    }

    getListGridCurrentPageResults(): AuditListResultDTO[] {
        if (this.gridStateInfo.pageData.has(this.gridStateInfo.currentPageIndex)) {
            return this.gridStateInfo.pageData.get(this.gridStateInfo.currentPageIndex);
        } else {
            return [];
        }
    }
    
    getListGridHeaderPageResults() : AuditListResultDTO[] {
        if (this.gridStateInfo.pageData.has(this.gridStateInfo.selectedHeaderRowPageIndex)) {
            return this.gridStateInfo.pageData.get(this.gridStateInfo.selectedHeaderRowPageIndex);
        } else {
            return [];
        }
    }
    
    getAllSelectedDataAcrossPages() : AuditListResultDTO[] {
        return [];
    }

    getCurrentPageSelectedRowsData(): AuditListResultDTO[] {
        const currentPageIndex = this.gridStateInfo.currentPageIndex;
        const currentPageData = this.gridStateInfo.pageData.has(currentPageIndex) ? this.gridStateInfo.pageData.get(currentPageIndex) : [];
        const selectedRowIndexes = this.gridStateInfo.selectedRowIndexesInPage.has(currentPageIndex) ? this.gridStateInfo.selectedRowIndexesInPage.get(currentPageIndex) : [];

        const selectedRowsData = [];
        currentPageData.forEach((data, index) => {
            if(selectedRowIndexes.includes(index)) {
                selectedRowsData.push(data);
            }
        });

        return selectedRowsData;
    }
    updateHeaderRowSelectedIndex(): void {
        if (this.gridStateInfo.selectedHeaderRowIndex != null || !this.gridStateInfo.pageData.has(this.gridStateInfo.selectedHeaderRowPageIndex)) {
            return;
        }

        const pageData = this.getListGridHeaderPageResults(); 
        const selectedRow = pageData[this.gridStateInfo.selectedHeaderRowIndex];

        if (this.selectedListRow.amsn !== selectedRow.amsn) {
            const selectedIndex = pageData.findIndex(data => data.amsn === this.selectedListRow.amsn);
            if(selectedIndex != -1) {
                this.gridStateInfo.selectedHeaderRowIndex = selectedIndex;
            }
        }
    }
    
    getSelectedRowDataAcrossPages() : AuditListResultDTO[] {
        if(this.gridStateInfo?.selectedRowDataAcrossPagesList){
            const allRowData: AuditListResultDTO[] = this.gridStateInfo.selectedRowDataAcrossPagesList
                                .map(entry => entry.rowData);
            return allRowData;
        }else{
            return [];
        }
    }
}
