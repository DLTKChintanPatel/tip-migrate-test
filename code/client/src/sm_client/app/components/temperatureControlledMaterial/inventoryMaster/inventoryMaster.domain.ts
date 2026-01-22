import { Injectable } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { ImSetup } from "src/sm_client/app/common/dataservice/domain/imSetup.model";
import { TCMInventoryStatus } from "src/sm_client/app/common/dataservice/domain/tcmInventoryStatus.model";
import { GtLocationResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model";
import { SupplierRestrictionObj } from "src/sm_client/app/types/tipBasicTypes";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TcmPwadmin } from "src/sm_client/app/common/dataservice/domain/tcmPwadmin.model";
import { TCMInventoryRecordDTO } from "src/sm_client/app/common/dataservice/dto/tCMInventoryRecordDTO.model";
import { QueryBuilderField, QueryBuilderQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { CopyInventoryRecordDTO } from "src/sm_client/app/common/dataservice/dto/copyInventoryRecordDTO.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type InventoryMasterDomainEventType = "SAVE_CHANGES" | "INVENTORY_MASTER_RECORD_CHANGED" | "OPEN_ENHANCED_MASS_UPDATE_MODAL" | "INVENTORY_MASTER_SELECTION_CHANGED";

export interface TCMInventoryRecordDTOExtenedType extends TCMInventoryRecordDTO {
    changeStatusAttachmentGrp?: number;
    remaininingRoomMinutes?: number;
    dateOfReceiptCompletion?: string;
    reqLimitByPerformed?: string;
    disableRow?: boolean;
    // Enhanced Modal Fields (Bug TFS-2331817)
    roomLifeMinutes?: number;
    handlingLifeMinutes?: number;
    accumulatedTime?: number;
    stagingLifeMinutes?: number;
    newLifeLimitExpDate?: string;
}
export interface MassUpdateFormData {
    // Status and Mode
    newInvnStatus: string;
    statusUpdateOnly: boolean;
    massUpdateType: 'update' | 'requalification';

    // Comments
    massCommentsText: string;

    // Date Fields
    newShelfLifeExpirationDate: string | null;
    newStorageLifeExpirationDate: string | null;
    newShelfLifeWipExpirationDate: string | null;
    dateOfInvManRecShi: string | null;
    newLifeLimitExpDate: string | null;
    dateOfRequalification: string | null;
    manufactureDateToCalculateShelfExpDate: string | null;

    // Numeric Fields - Remaining Life
    newRemainingRoomMinutes: number | null;
    newRemainingHandlingLifeMinutes: number | null;
    remainingRoomMinutesUpdate: number | null;
    remainingHandlingLifeMinutesUpdate: number | null;

    // Numeric Fields - Container
    newRemainingContainerQty: number | null;
    remainingContainerQtyUpdate: number | null;

    // Numeric Fields - Enhanced Modal (Bug TFS-2331817)
    newMechanicalLifeMinutes: number | null;
    newHandlingLifeMinutes: number | null;
    newAccumulatedTime: number | null;
    newStagingLifeMinutes: number | null;

    // Toggle States - Room Minutes
    increaseRemRoomMins: boolean;
    decreaseRemRoomMins: boolean;

    // Toggle States - Handling Life
    increaseRemHandlingLifeMins: boolean;
    decreaseRemHandlingLifeMins: boolean;

    // Toggle States - Container Qty
    increaseRemContainerQty: boolean;
    decreaseRemContainerQty: boolean;

    // Action Type Toggles
    mechanicalLifeActionType: 'increase' | 'decrease';
    handlingLifeActionType: 'increase' | 'decrease';
    containerQtyActionType: 'increase' | 'decrease';

    // Permission Flags
    allowShelfLifeExpEdit: boolean;
    allowShelfLifeWipExpEdit: boolean;
    allowEditRemainingRoomMinutes: boolean;
    requalificationEnabled: boolean;

    // Mode Flags
    isRequalificationModeReadOnly: boolean;
    isUpdateModeReadOnly: boolean;
    launchedFromHeader: boolean;

    // UI Flags
    showWarningMsgForRequalification: boolean;
    dateOfInvManRecShiUpdated: boolean;

    // Text Fields
    preReleaseNumberUpdate: string | null;
    clearPreReleaseNumber: string;
    shelfLifeCalcDateType: string;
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
    newShelfLifeExpirationDate: string;
    newRemainingRoomMinutes: number;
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
    newShelfLifeWipExpirationDate: string;
    newLifeLimitExpDate: string;
    newStorageLifeExpirationDate: string;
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
    massUpdateFormData: MassUpdateFormData;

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
        // Initialize Mass Update Form Data
        this.massUpdateFormData = {
            newInvnStatus: '',
            statusUpdateOnly: false,
            massUpdateType: 'update',
            massCommentsText: '',
            newShelfLifeExpirationDate: null,
            newStorageLifeExpirationDate: null,
            newShelfLifeWipExpirationDate: null,
            dateOfInvManRecShi: null,
            newLifeLimitExpDate: null,
            dateOfRequalification: null,
            manufactureDateToCalculateShelfExpDate: null,
            newRemainingRoomMinutes: null,
            newRemainingHandlingLifeMinutes: null,
            remainingRoomMinutesUpdate: null,
            remainingHandlingLifeMinutesUpdate: null,
            newRemainingContainerQty: null,
            remainingContainerQtyUpdate: null,
            newMechanicalLifeMinutes: null,
            newHandlingLifeMinutes: null,
            newAccumulatedTime: null,
            newStagingLifeMinutes: null,
            increaseRemRoomMins: false,
            decreaseRemRoomMins: false,
            increaseRemHandlingLifeMins: false,
            decreaseRemHandlingLifeMins: false,
            increaseRemContainerQty: false,
            decreaseRemContainerQty: false,
            mechanicalLifeActionType: 'increase',
            handlingLifeActionType: 'increase',
            containerQtyActionType: 'increase',
            allowShelfLifeExpEdit: false,
            allowShelfLifeWipExpEdit: false,
            allowEditRemainingRoomMinutes: false,
            requalificationEnabled: false,
            isRequalificationModeReadOnly: true,
            isUpdateModeReadOnly: false,
            launchedFromHeader: false,
            showWarningMsgForRequalification: false,
            dateOfInvManRecShiUpdated: false,
            preReleaseNumberUpdate: null,
            clearPreReleaseNumber: '',
            shelfLifeCalcDateType: 'I'
        };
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
        this.newShelfLifeExpirationDate = '';
        this.newStorageLifeExpirationDate = '';
        this.newRemainingRoomMinutes = null;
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
