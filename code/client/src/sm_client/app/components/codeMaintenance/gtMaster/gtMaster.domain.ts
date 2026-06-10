import { Injectable, QueryList, signal, computed } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import DataSource from "devextreme/data/data_source";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { GtCategoryResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtCategoryResponseDTO.model";
import { GtMasterResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtMasterResponseDTO.model";
import { GtMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model";
import { GtIndustrialSecClassResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtIndustrialSecClassResponseDTO.model";
import { GtFedSupplyClassResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtFedSupplyClassResponseDTO.model";
import { GtFedSupplyCodeResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtFedSupplyCodeResponseDTO.model";
import { GtToolClass } from "src/sm_client/app/common/dataservice/domain/gtToolClass.model";
import { GtToolClassResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtToolClassResponseDTO.model";
import { GtStatus } from "src/sm_client/app/common/dataservice/domain/gtStatus.model";
import { GtLocationResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GtType } from "src/sm_client/app/common/dataservice/domain/gtType.model";
import { GtTransRecordDTO } from "src/sm_client/app/common/dataservice/dto/gtTransRecordDTO.model";
import { GtTstStationResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtTstStationResponseDTO.model";
import { GtStdUsedResponeDTO } from "src/sm_client/app/common/dataservice/dto/gtStdUsedResponeDTO.model";
import { GtPreventMaintenance } from "src/sm_client/app/common/dataservice/domain/gtPreventMaintenance.model";
import { GtMasterHistResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtMasterHistResponseDTO.model";
import { PaginatedGridDomain } from "../../tipBasicComponents/grid/paginatedGrid.domain";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type GtMasterDomainEventType = "SAVE_DATA" | "CANCEL_DATA" | "DELETE_DATA" | "RECORD_CHANGED" | "GT_MASTER_PRINT_LABELS" | "SET_WARNING_MESS" | "DATA_MODIFIED" | "RECORD_REFRESHED";

type modifiedProperties = "dateModified" | "lastActivityDate" | "lastCalDate" | "calDueDate" | "purchaseDate" | "contractAuthDate" | "contractPostDate"
    | "invDate" | "invRefDocDate" | "invPostDate" | "dateService" | "dueDate" | "freqChangeDate" | "recalcCalStatusDate" | "pmDueDate"
    | "statusCodeDate" | "delinqNoticeDate" | "escCalibDate" | "escTransDate" | "dateConfirmed";

export interface StroageType {
    storageType: string;
    storageTypeDesc: string;
}

export interface ExtendedGtMaster extends Omit<GtMasterResponseDTO, modifiedProperties> {
    dateModified?: string | Date;
    lastActivityDate?: string | Date;
    lastCalDate?: string | Date;
    calDueDate?: string | Date;
    purchaseDate?: string | Date;
    contractAuthDate?: string | Date;
    contractPostDate?: string | Date;
    invDate?: string | Date;
    invRefDocDate?: string | Date;
    invPostDate?: string | Date;
    dateService?: string | Date;
    dueDate?: string | Date;
    freqChangeDate?: string | Date;
    recalcCalStatusDate?: string | Date;
    pmDueDate?: string | Date;
    isInitilized?: boolean;
    gtLocations?: GtLocationResponseDTO[];
    commentText?: string;
    gtMasterMtsnLoaded?: number;
    catalogText?: string;
    catalogMtsnLoaded?: number;
    storageTypeList?: StroageType[];
    siteCodeList?: string[];
    statusCodeDate?: string | Date;
    delinqNoticeDate?: string | Date;
    escCalibDate?: string | Date;
    escTransDate?: string | Date;
    dateConfirmed?: string | Date;
    gtCategoryList?: GtCategoryResponseDTO[];
    isCommentUpdated?: boolean;
    isCatalogUpdated?: boolean;
    isAttachmentUpdated?: boolean;
    securityClassificationList?: GtIndustrialSecClassResponseDTO[];
    fedSupplyClassificationList?: GtFedSupplyClassResponseDTO[];
    fedSupplyCodeList?: GtFedSupplyCodeResponseDTO[];
    assetClassificationList?:  GtToolClass[] | GtToolClassResponseDTO[];
    assetStatusList?: GtStatus[];
    gtStatusCodeUpdated?: boolean;
    gtDescriptionList?: string[];
    toolLimitationMtsnLoaded?: number;
    toolLimitationComments?: string;
    isToolLimitationCommentUpdated?: boolean;
    isToolLimitationAttachmentUpdated?: boolean;
    warehouse?: string;
    revisedByName?: string;
    statusRevisedByName?: string;

}

@Injectable({
    providedIn: 'root'
})
export class GtMasterDomain extends PaginatedGridDomain<ExtendedGtMaster, GtMasterDomainEventType> implements DomainInterface {
    private readonly KEY_NAME = 'toolNum';
    userData: any;
    mapSource: DataSource;
    readonly active = signal<boolean>(true);
    readonly recordEdited = signal<boolean>(false);
    readonly newRecord = signal<boolean>(false);
    readonly saveDataDisable = signal<boolean>(true);
    readonly currentSelectedRecord = signal<ExtendedGtMaster>({} as ExtendedGtMaster);
    readonly activeRecords = signal<boolean>(true);
    readonly isGtMasterRecReadOnly = signal<boolean>(false);
    copyWizardNewRecordAssetNumber: string;
    readonly copyWizardNewRecordList = signal<GtMasterRequestDTO[]>([]);
    lockedToolNum: number | string;
    readonly enablePrintLable = signal<boolean>(false);
    gtMaster: ExtendedGtMaster = { calStandard: 'F' } as ExtendedGtMaster;
    allAttachmentBarSettings: TipAttachmentSettings[];
    commentAttachmentSettings: TipAttachmentSettings;
    toolLimitationAttachmentSettings: TipAttachmentSettings;
    commentUpdated: boolean;
    attachmentUpdated: boolean;
    lookUpField: {[key: string]: string};
    gtType: GtType;
    readonly viewOnly = signal<boolean>(false);
    readonly userHasEditAccess = signal<boolean>(false);
    userHasViewAccess: boolean;
    userHasViewAccessGtType: boolean;
    readonly gtDescriptionList = signal<string[]>([]);
    addCol: {[key: string]: QueryBuilderField;};
    readonly assetClassificationList = signal<GtToolClass[] | GtToolClassResponseDTO[]>([]);
    GtMasterStnRelationData: GtStdUsedResponeDTO[];
    readonly assetStatusList = signal<GtStatus[]>([]);
    fedSupplyCodeList: GtFedSupplyCodeResponseDTO[];
    fedSupplyClassificationList: GtFedSupplyClassResponseDTO[];
    securityClassificationList: GtIndustrialSecClassResponseDTO[];
    readonly multipleSelectedRecords = signal<ExtendedGtMaster[]>([]);
    readonly refreshDataSource = signal<number>(0);
    currentRecordIndex: number;
    gtMasterOrig: ExtendedGtMaster;
    lockedByOther: boolean;
    recordLockStatusMessage: any;
    gtLocations: GtLocationResponseDTO[];
    queryArg: QueryBuilderConfig;
    lastQuery: QueryBuilderQueryType;
    qfQuery: QueryBuilderQueryType;
    viewTransactionListGridData: GtTransRecordDTO[];
    isGtMasterUpdating: boolean;
    gtCategoryList: GtCategoryResponseDTO[];
    RevisionHistoryData: GtMasterHistResponseDTO[];
    gtMasterPreventMaintenanceData: GtPreventMaintenance[];
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    testStationData: GtTstStationResponseDTO[];
    allAttachmentBarComponents: TipAttachmentBarComponent[] = [];
    headerToolNum: string;
    commentAttachment: TipAttachmentBarComponent;
    toolLimitationAttachment: TipAttachmentBarComponent;
    topicSubscribers: any[] = [];
    isRecordRefreshing?: boolean = false;
    wasRecordLockedbyOther?: boolean = false;
    initiateQuery: boolean = false;

    constructor() {
        super();
        this.initialize();
    }

    getKeyName(): string {
        return this.KEY_NAME;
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

    clear() {}

    initialize() {
        this.initGridStateInfo();
        this.mapSource = null;
        this.active.set(true);
        this.recordEdited.set(false);
        this.newRecord.set(false);
        this.saveDataDisable.set(true);
        this.currentSelectedRecord.set({} as ExtendedGtMaster);
        this.activeRecords.set(true);
        this.isGtMasterRecReadOnly.set(false);
        this.copyWizardNewRecordAssetNumber = "";
        this.copyWizardNewRecordList.set([]);
        this.lockedToolNum = 0;
        this.enablePrintLable.set(false);
        this.gtMaster = {
            "calStandard" : "F"
        } as ExtendedGtMaster;
        this.allAttachmentBarSettings = [];
        this.initLookUpElement();
    }

    initGridStateInfo() {
        this.resetGridStateInfo(this.getKeyName());
    }

    createRecord() {
        this.recordEdited.set(true);
        this.newRecord.set(true);
        this.saveDataDisable.set(false);
        this.isGtMasterRecReadOnly.set(false);
    }

    recordIsEdited() {
        this.recordEdited.set(true);
        this.saveDataDisable.set(false);
    }

    saveCancel() {
        this.recordEdited.set(false);
        this.newRecord.set(false);
        this.commentUpdated = false;
        this.attachmentUpdated = false;
        this.saveDataDisable.set(true);
        if ( this.gtMaster ) {
            this.gtMaster.isInitilized = false;
        }
    }

    initLookUpElement() {
        this.lookUpField = {
            "stockRoom":      "STOCK_ROOM",
            "location":       "STOCK_ROOM_LOCATION",
            "category":       "STANDARD_TOOL_NUMBER",
            "partNumber":     "PART_NUMBER",
            "manufacturer":   "MANUFACTURER",
            "toolClass":      "TOOL_CLASSIFICATION",
            "fedSupplyCode":  "FEDERAL_SUPPLY_CODE",
            "fedSupplyClass": "FEDERAL_SUPPLY_CLASSIFICATION",
            "commRefNum":     "PROCEDURE_CODE",
            "toolFamily":     "TOOL_FAMILY",
            "warehouse":      "WAREHOUSE",
            "poNumber":       "PO_NUMBER_PO_LINE_NUMBER_COMBINATION"
        };
    }

    setGtType ( type: GtType ) {
        this.gtType = type;
    }

    getGtType() {
        return this.gtType;
    }

}
