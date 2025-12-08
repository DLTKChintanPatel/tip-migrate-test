import { Injectable, ViewChild } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { ImSetup } from "src/sm_client/app/common/dataservice/domain/imSetup.model";
import { TCMInventoryStatus } from "src/sm_client/app/common/dataservice/domain/tcmInventoryStatus.model";
import { GtLocationResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model";
import { SupplierRestrictionObj } from "src/sm_client/app/types/tipBasicTypes";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TcmPwadmin } from "src/sm_client/app/common/dataservice/domain/tcmPwadmin.model";
import { TCMInventoryRecordDTO } from "src/sm_client/app/common/dataservice/dto/tCMInventoryRecordDTO.model";
import { QueryBuilderField, QueryBuilderQueryType } from "../../tipBasicComponents/query-builder/query-builder.types";
import { CopyInventoryRecordDTO } from "src/sm_client/app/common/dataservice/dto/copyInventoryRecordDTO.model";
import { keyValueType } from "./inventoryMasterCommon.controller";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";

export type InventoryMasterDomainEventType = "SAVE_CHANGES" | "INVENTORY_MASTER_RECORD_CHANGED";

export interface TCMInventoryRecordDTOExtenedType extends TCMInventoryRecordDTO {
    changeStatusAttachmentGrp?: number;
    remaininingRoomMinutes?: number;
    dateOfReceiptCompletion?: string;
    reqLimitByPerformed?: string;
    disableRow?: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class InventoryMasterDomain extends EventQueueService<InventoryMasterDomainEventType, any> implements DomainInterface {
    recordEdited: boolean;
    newRecord: boolean;
    isScreenReadOnly: boolean;
    pwAdmin: TcmPwadmin;
    imSetup: ImSetup;
    activeStatuses: string[];
    allInventoryStatusList: TCMInventoryStatus[];
    statusListForChangeStatus: string[];
    defaultForNewStatus: string;
    allInventoryStatusListForChangeStatus: string[];
    inventoryStatusListForChangeStatus: string[];
    outStatusListForChangeStatus: string[];
    inventoryMasterListGridData: TCMInventoryRecordDTOExtenedType[];
    currentInventoryMasterListGridResults: TCMInventoryRecordDTOExtenedType[];
    currentIMIndex: number;
    currentSelectedIM: TCMInventoryRecordDTOExtenedType;
    statusChangedBy: string;
    changeStatusComment: string;
    inventoryStatus: string;
    addCol: {[key: string]: QueryBuilderField;};
    allAttachmentBarSettingsComponent: TipAttachmentBarComponent[];
    containerOpened: string;
    copyRecordWIP: boolean;
    disableCopyModalGenerateBtn: boolean;
    numberOfCopies: number;
    copyRecordGenerateList: CopyInventoryRecordDTO[];
    containerCreateMethod: string;
    associatedRecordQty: number;
    gridListTotal: number;
    associatedContainerQty: number;
    duplicateAssociatedContainerQty: number;
    grandTotal: number;
    dateOfRequalification: Date;
    newShelfLifeExpirationDateReq: string;
    newRemainingRoomMinutesReq: number;
    requalifiedBy: string;
    authorizingDocument: string;
    requalificationAttachmentGrp: number;
    mapSource: DataSource;
    isIMTabEdited: boolean;
    isImUpdating: boolean;
    isImCreating: boolean;
    supplierRestrictionObj: SupplierRestrictionObj;
    supplierRestricted: boolean;
    gtLocationList: GtLocationResponseDTO[];
    requalificationCommentText: string;
    newShelfLifeWipExpirationDateReq: string;
    newLifeLimitExpDate: string;
    requalificationCommentUpdated: boolean;
    copyPRNtoNewRecord: boolean;
    businessUnit: string;
    isBuIndependent: boolean;
    curretnlySelectedInventoryMasterRows: TCMInventoryRecordDTOExtenedType[];
    qfQuery: QueryBuilderQueryType;
    isDataLoading: boolean;
    partNumberOnly: boolean;
    allAttachmentBarSettings: any[];
    risn: number;
    moduleSetup: boolean;
    
    //Moved from List for mass update
    attachmentSettings: TipAttachmentSettings;
    requalificationEnabled: boolean;
    increaseRemRoomMins: boolean;
    decreaseRemRoomMins: boolean;
    increaseRemHandlingLifeMins: boolean;
    decreaseRemHandlingLifeMins: boolean;
    selectedRowsDataForMassUpdate: TCMInventoryRecordDTOExtenedType[];
    newInvnStatus: string;
    massCommentsText: string;
    statusUpdateOnly: boolean;
    massUpdateType: string;
    allowShelfLifeExpEdit: boolean;
    newShelfLifeExpirationDateMass: string;
    newStorageLifeExpirationDate: string;
    newShelfLifeWipExpirationDateMass: string;
    newRemainingRoomMinutesMass: number;
    newRemainingHandlingLifeMinutes: number;
    remainingRoomMinutesUpdate: number;
    remainingHandlingLifeMinutesUpdate: number;
    allowEditRemainingRoomMinutes: boolean;
    showWarningMsgForRequalification: boolean;
    preReleaseNumberUpdate: string;
    clearPreReleaseNumber: string;
    shelfLifeCalcDateType: string;
    shelfLifeCalcDateTypeOptions: keyValueType[];
    dateOfInvManRecShi: string;
    dateOfInvManRecShiUpdated: boolean;
    newRemainingContainerQty: number;
    remainingContainerQtyUpdate: number;
    increaseRemContainerQty: boolean;
    decreaseRemContainerQty: boolean;
    massReasonForAdjustmentOfContainerQty: string;
    massAttachmentGrp: number;
    allowShelfLifeWipExpEdit: boolean;
    enabledSelectedRowsForMassReqalification: TCMInventoryRecordDTOExtenedType[];
    manufactureDateToCalculateShelfExpDate: string;
    inventoryMasterMassListGridContainer: string;
    inventoryMasterMassListGenericName: string;
    inventoryMasterMassListGridConfig: TipGridConfig<TCMInventoryRecordDTOExtenedType>;
    inventoryMasterMassListGridHelper: GridHelper;
    massCommentsEditorComponent: DxHtmlEditorComponent;
    inventoryMassUpdateAttachementComponent: TipAttachmentBarComponent;
    inventoryMasterListGridComponent: GridComponent;
    inventoryMasterMassListGridComponent: GridComponent;
    isLauchedFromHeader: boolean;
    newMechanicalLifeMinutes: number;
    newHandlingLifeMinutes: number;
    newAccumulatedTime: number;
    newStagingLifeMinutes: number;

    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }
    
    clear() {
        // General
        this.recordEdited = false;
        this.newRecord = false;
        this.isScreenReadOnly = false;
        this.pwAdmin = {};
        this.imSetup = {};
        this.activeStatuses = [];
        this.allInventoryStatusList = [];
        this.statusListForChangeStatus = [];
        this.defaultForNewStatus = "";
        this.allInventoryStatusListForChangeStatus = [];
        this.inventoryStatusListForChangeStatus = [];
        this.outStatusListForChangeStatus = [];

        // List Tab
        this.inventoryMasterListGridData = [];
        this.currentInventoryMasterListGridResults = [];
        this.currentIMIndex = 0;
        this.currentSelectedIM = {};

        //Change Status
        this.statusChangedBy = '';
        this.changeStatusComment = '';
        this.inventoryStatus = '';

        this.clearRequalificationData();
        this.clearCopyModalData();

        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
        this.allAttachmentBarSettingsComponent = [];
        this.containerOpened = undefined;
    }

    clearCopyModalData() {
        this.copyRecordWIP = false;
        this.disableCopyModalGenerateBtn = false;
        this.numberOfCopies = 1;
        this.copyRecordGenerateList = [];
        this.containerCreateMethod = "I";
        this.associatedRecordQty = 0;
        this.gridListTotal = 0;
        this.associatedContainerQty = 0;
        this.duplicateAssociatedContainerQty = 0;
        this.grandTotal = this.currentSelectedIM.initialContainerQty != null ? this.currentSelectedIM.initialContainerQty : 0;
    }

    clearRequalificationData() {
        this.dateOfRequalification = new Date();
        this.newShelfLifeExpirationDateReq= '';
        this.newRemainingRoomMinutesReq = null;
        this.requalifiedBy = '';
        this.authorizingDocument = '';
        this.requalificationAttachmentGrp = 0;
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.inventoryMasterListGridData.slice(),
            "paginate": false
        });
    }

    cancelChanges() {
        this.recordEdited = false;
        this.copyRecordWIP = false;
        this.clearIdentificationTab();
    }
    
    clearIdentificationTab() {
        this.isIMTabEdited = false;
    }
}