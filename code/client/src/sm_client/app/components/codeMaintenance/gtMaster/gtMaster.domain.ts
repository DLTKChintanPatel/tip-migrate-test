import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { QueryBuilderConfig, QueryBuilderQueryType } from "../../tipBasicComponents/query-builder/query-builder.types";
import DataSource from "devextreme/data/data_source";
import { TipInfoDrilldownComponent } from "../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { GtCategoryResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtCategoryResponseDTO.model";

export type GtMasterDomainEventType = "SAVE_DATA" | "CANCEL_DATA" | "DELETE_DATA" | "RECORD_CHANGED" 
    | "GT_MASTER_PRINT_LABELS" | "SET_WARNING_MESS";


@Injectable({
    providedIn: 'root'
})
export class GtMasterDomain extends EventQueueService<GtMasterDomainEventType, any> implements DomainInterface {
    userData: any;
    mapSource: DataSource;
    active: boolean;
    queryData: any[];
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: any[];
    currentGridResults: any[];
    currentSelectedRecord: any;
    activeRecords: boolean;
    isGtMasterRecReadOnly: boolean;
    copyWizardNewRecordAssetNumber: string;
    copyWizardNewRecordList: any[];
    lockedToolNum: number | string;
    enablePrintLable: boolean;
    gtMaster: any;
    allAttachmentBarSettings: any[];
    commentUpdated: boolean;
    attachmentUpdated: boolean;
    lookUpField: { stockRoom: string; location: string; category: string; partNumber: string; manufacturer: string; toolClass: string; fedSupplyCode: string; fedSupplyClass: string; commRefNum: string; toolFamily: string; };
    gtType: any;
    viewOnly: boolean;
    userHasEditAccess: boolean;
    userHasViewAccess: boolean;
    userHasViewAccessGtType: boolean;
    gtDescriptionList: any;
    addCol: any;
    assetClassificationList: any;
    assetStatusList: any;
    fedSupplyCodeList: any;
    fedSupplyClassificationList: any;
    securityClassificationList: any;
    multipleSelectedRecords: any[];
    currentRecordIndex: number;
    gtMasterOrig: any;
    lockedByOther: boolean;
    recordLockStatusMessage: any;
    gtLocations: any;
    queryArg: QueryBuilderConfig;
    lastQuery: QueryBuilderQueryType;
    qfQuery: any;
    viewTransactionListGridData: any;
    isGtMasterUpdating: boolean;
    gtCategoryList: GtCategoryResponseDTO[];
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();

    constructor() {
        super();   
        this.initialize(); 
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
        this.mapSource = null; //TODO:
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
        this.activeRecords = true;
        this.isGtMasterRecReadOnly = false;
        this.copyWizardNewRecordAssetNumber = "";
        this.copyWizardNewRecordList = [];
        this.lockedToolNum = 0;
        this.enablePrintLable = false;
        this.gtMaster = {};
        this.allAttachmentBarSettings = [];
        this.initLookUpElement();
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
        this.isGtMasterRecReadOnly = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.commentUpdated = false;
        this.attachmentUpdated = false;
        this.saveDataDisable = true;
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
            "toolFamily":     "TOOL_FAMILY"
        };
    }

    setGtType ( type ) {
        this.gtType = type;
    }

    getGtType() {
        return this.gtType;
    }
}