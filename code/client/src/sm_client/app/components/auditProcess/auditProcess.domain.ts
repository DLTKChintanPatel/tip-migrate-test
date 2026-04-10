import { Injectable, signal } from "@angular/core";
import { SupplierRestrictionObj } from "../../types/tipBasicTypes";
import { QueryBuilderField, QueryBuilderQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { AuditListResultDTO } from "src/sm_client/app/common/dataservice/dto/auditListResultDTO.model";
import { AmPwadmin } from "src/sm_client/app/common/dataservice/domain/amPwadmin.model";
import DataSource from "devextreme/data/data_source";
import { AuditIdentificationResponseDTO } from "src/sm_client/app/common/dataservice/dto/auditIdentificationResponseDTO.model";
import { AmRecordAndDescriptionDTO } from "src/sm_client/app/common/dataservice/dto/amRecordAndDescriptionDTO.model";
import { AmType } from "src/sm_client/app/common/dataservice/domain/amType.model";
import { BaseInterface } from "src/sm_client/app/common/dataservice/domain/baseInterface.model";
import { CriteriaDetailsResponseDTO } from "src/sm_client/app/common/dataservice/dto/criteriaDetailsResponseDTO.model";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { SavedCriteriaListResponseDTO } from "src/sm_client/app/common/dataservice/dto/savedCriteriaListResponseDTO.model";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { popupOkClickType, TipPopupComponent } from "src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.component";
import { PaginatedGridDomain } from "src/sm_client/app/components/tipBasicComponents/grid/paginatedGrid.domain";
import { DomainInterface } from "../../interfaces/domain.interface";

export type AuditProcessDomainEventType = "AM_RECORD_SAVE" | "AM_RELOAD" | "AM_RECORD_CHANGED" 
    | "AM_INITIATE" | "AM_PREVIEW" | "AM_REASSIGN" | "AM_GENERATE_CA" | "AM_OFFLINE_AUDIT" 
    | "AM_COMPLETE" | "AM_DOWNLOAD_REPORT_ALL_RECORDS_CURR_QUERY" | "RECORD_REFRESHED" | "POP_UP_DATA_OK_CLICKED" | "POP_UP_DATA_CANCEL_CLICKED";

type modifiedType = "amRecord";
export interface AmRecordAndDescriptionDTOModified extends AmRecordAndDescriptionDTO {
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
export class AuditProcessDomain extends PaginatedGridDomain<AuditListResultDTO, AuditProcessDomainEventType> implements DomainInterface {
    sequenceNumber = signal<number>(null);
    revision = signal<number>(null);
    auditStatus = signal<string>('');
    assignedTo = signal<string>('');
    auditType = signal<string>('');
    dateAuditDue = signal<string>('');
    businessUnit = signal<string>('');
    isBuIndependent: boolean;
    fracasIdentifierList: string[];
    defaultContacts: SupplierContactDTO[];
    amPwadmin: AmPwadmin;
    query: QueryBuilderQueryType;
    auditCriteriaAndDetails: SavedCriteriaListResponseDTO;
    auditResults: AuditListResultDTO[];
    currentGridResults: AuditListResultDTO[];
    auditListGridState: string;
    auditTypeListGridState: string;
    auditIdentificationTabParams: any;
    auditResultsTabParams: string;
    selectedListRow: AuditListResultDTO;
    amType: AmType;
    mapSource: DataSource;
    allAttachmentBarSettings: any[];
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    supplierRestrictionObj: SupplierRestrictionObj;
    recordLockStatusMessage = signal<string>('');
    amRecord: AmRecordAndDescriptionDTOModified;
    stateToReturn: string;
    lastQuery: QueryBuilderQueryType;
    qfQuery: QueryBuilderQueryType;
    ignoreUrl: boolean;
    previewCritDataList: CriteriaDetailsResponseDTO[];
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    addCol: {[key: string]: QueryBuilderField;};

    auditListForDownload: any;
    tipPopupComponent = new LazyLoadedChildHelper<TipPopupComponent>();
    popupOkClickedData: popupOkClickType;
    previousState: string;

    currentAuditRecordIndex = signal<number>(0);
    lockedSn = signal<number>(0);
    caRequired = signal<boolean>(false);
    recordChanged = signal<boolean>(false);
    isFromUIConfiguration = signal<boolean>(false);
    isAuditReadOnly = signal<boolean>(false);
    hasEdit = signal<boolean>(false);
    userHasViewAccessAmType = signal<boolean>(false);
    lockedByOther = signal<boolean>(false);
    isRecordRefreshing = signal<boolean>(false);

    constructor() {
        super();
        this.clear();
        this.defaultContacts = [];
        this.currentAuditRecordIndex.set(0);
        this.lockedSn.set(0);
        this.query = {};
        this.caRequired.set(false);
        this.recordChanged.set(false);
        this.isPivotGridUpdated = false;
    }
    
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit.set(userData.businessUnit);
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent && (!userData || !this.businessUnit() || this.businessUnit() !== userData.businessUnit);
    }

    clear() {
        this.amPwadmin = {};
        this.auditResults = [];
        this.currentGridResults = [];
        this.auditListGridState = "";
        this.auditTypeListGridState = "";
        this.auditIdentificationTabParams = null;
        this.auditResultsTabParams = "";
        this.selectedListRow = null;
        this.amType = [];
        this.isFromUIConfiguration.set(false);
        this.mapSource = {} as DataSource;
        this.auditCriteriaAndDetails = null;
        this.allAttachmentBarSettings = [];
        this.amRecord = {};
        this.fracasIdentifierList = [];
        this.addCol = { "active": { 'val': true, 'display': 'ACTIVE' } };
        this.initGridStateInfo();
    }

    initGridStateInfo() {
        this.resetGridStateInfo("amsn");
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
        this.gridStateInfo.selectedHeaderRowIndex = this.currentAuditRecordIndex();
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
}
