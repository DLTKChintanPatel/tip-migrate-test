import { Injectable, signal } from "@angular/core";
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
    // Regular properties (not used in templates)
    recordEdited: boolean;
    allInventoryStatusList: TCMInventoryStatus[];
    defaultForNewStatus: string;
    allInventoryStatusListForChangeStatus: string[];
    outStatusListForChangeStatus: string[];
    currentIMIndex: number;
    addCol: {[key: string]: QueryBuilderField;};
    allAttachmentBarSettingsComponent: TipAttachmentBarComponent[];
    containerOpened: string;
    requalificationAttachmentGrp: number;
    mapSource: DataSource;
    isIMTabEdited: boolean;
    isImUpdating: boolean;
    isImCreating: boolean;
    supplierRestrictionObj: SupplierRestrictionObj;
    gtLocationList: GtLocationResponseDTO[];
    requalificationCommentUpdated: boolean;
    copyPRNtoNewRecord: boolean;
    businessUnit: string;
    isBuIndependent: boolean;
    isDataLoading: boolean;
    allAttachmentBarSettings: any[];
    risn: number;
    moduleSetup: boolean;
    massUpdateFormData: MassUpdateFormData;
    duplicateAssociatedContainerQty: number;

    // Signal properties (used in templates)
    newRecord = signal<boolean>(false);
    isScreenReadOnly = signal<boolean>(false);
    pwAdmin = signal<TcmPwadmin>({});
    imSetup = signal<ImSetup>({});
    activeStatuses = signal<string[]>([]);
    statusListForChangeStatus = signal<string[]>([]);
    inventoryStatusListForChangeStatus = signal<string[]>([]);
    inventoryMasterListGridData = signal<TCMInventoryRecordDTOExtenedType[]>([]);
    currentInventoryMasterListGridResults = signal<TCMInventoryRecordDTOExtenedType[]>([]);
    currentSelectedIM = signal<TCMInventoryRecordDTOExtenedType>({});
    statusChangedBy = signal<string>('');
    changeStatusComment = signal<string>('');
    inventoryStatus = signal<string>('');
    copyRecordWIP = signal<boolean>(false);
    disableCopyModalGenerateBtn = signal<boolean>(false);
    numberOfCopies = signal<number>(1);
    copyRecordGenerateList = signal<CopyInventoryRecordDTO[]>([]);
    containerCreateMethod = signal<string>("I");
    associatedRecordQty = signal<number>(0);
    gridListTotal = signal<number>(0);
    associatedContainerQty = signal<number>(0);
    grandTotal = signal<number>(0);
    dateOfRequalification = signal<Date>(new Date());
    newShelfLifeExpirationDate = signal<string>('');
    newRemainingRoomMinutes = signal<number>(null);
    requalifiedBy = signal<string>('');
    authorizingDocument = signal<string>('');
    requalificationCommentText = signal<string>('');
    newShelfLifeWipExpirationDate = signal<string>('');
    newLifeLimitExpDate = signal<string>('');
    newStorageLifeExpirationDate = signal<string>('');
    curretnlySelectedInventoryMasterRows = signal<TCMInventoryRecordDTOExtenedType[]>([]);
    qfQuery = signal<QueryBuilderQueryType>(undefined);
    partNumberOnly = signal<boolean>(false);
    supplierRestricted = signal<boolean>(false);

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
        // General - regular properties
        this.recordEdited = false;
        this.allInventoryStatusList = [];
        this.defaultForNewStatus = "";
        this.allInventoryStatusListForChangeStatus = [];
        this.outStatusListForChangeStatus = [];
        this.currentIMIndex = 0;
        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
        this.allAttachmentBarSettingsComponent = [];
        this.containerOpened = undefined;

        // General - signals
        this.newRecord.set(false);
        this.isScreenReadOnly.set(false);
        this.pwAdmin.set({});
        this.imSetup.set({});
        this.activeStatuses.set([]);
        this.statusListForChangeStatus.set([]);
        this.inventoryStatusListForChangeStatus.set([]);

        // List Tab - signals
        this.inventoryMasterListGridData.set([]);
        this.currentInventoryMasterListGridResults.set([]);
        this.currentSelectedIM.set({});

        // Change Status - signals
        this.statusChangedBy.set('');
        this.changeStatusComment.set('');
        this.inventoryStatus.set('');

        this.clearRequalificationData();
        this.clearCopyModalData();

        // Initialize Mass Update Form Data - regular property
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
        this.copyRecordWIP.set(false);
        this.disableCopyModalGenerateBtn.set(false);
        this.numberOfCopies.set(1);
        this.copyRecordGenerateList.set([]);
        this.containerCreateMethod.set("I");
        this.associatedRecordQty.set(0);
        this.gridListTotal.set(0);
        this.associatedContainerQty.set(0);
        this.duplicateAssociatedContainerQty = 0;
        this.grandTotal.set(this.currentSelectedIM().initialContainerQty != null ? this.currentSelectedIM().initialContainerQty : 0);
    }

    clearRequalificationData() {
        this.dateOfRequalification.set(new Date());
        this.newShelfLifeExpirationDate.set('');
        this.newStorageLifeExpirationDate.set('');
        this.newRemainingRoomMinutes.set(null);
        this.requalifiedBy.set('');
        this.authorizingDocument.set('');
        this.requalificationAttachmentGrp = 0;
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.inventoryMasterListGridData().slice(),
            "paginate": false
        });
    }

    cancelChanges() {
        this.recordEdited = false;
        this.copyRecordWIP.set(false);
        this.clearIdentificationTab();
    }

    clearIdentificationTab() {
        this.isIMTabEdited = false;
    }
}
