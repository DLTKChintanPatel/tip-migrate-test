import { Injectable } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { ImSetup } from "src/sm_client/app/common/dataservice/domain/imSetup.model";
import { TCMInventoryStatus } from "src/sm_client/app/common/dataservice/domain/tcmInventoryStatus.model";
import { GtLocationResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model";
import { SupplierRestrictionObj } from "src/sm_client/app/types/tipBasicTypes";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";

export type InventoryMasterDomainEventType = "SAVE_CHANGES" | "INVENTORY_MASTER_RECORD_CHANGED";

@Injectable({
    providedIn: 'root'
})
export class InventoryMasterDomain extends EventQueueService<InventoryMasterDomainEventType, any> implements DomainInterface {
    recordEdited: boolean;
    newRecord: boolean;
    isScreenReadOnly: boolean;
    pwAdmin: any;
    imSetup: ImSetup;
    activeStatuses: string[];
    allInventoryStatusList: TCMInventoryStatus[];
    statusListForChangeStatus: string[];
    defaultForNewStatus: string;
    gtLocations: any[];
    allInventoryStatusListForChangeStatus: string[];
    inventoryStatusListForChangeStatus: any[];
    outStatusListForChangeStatus: string[];
    inventoryMasterListGridData: any[];
    currentInventoryMasterListGridResults: any[];
    currentIMIndex: number;
    currentSelectedIM: any;
    statusChangedBy: string;
    changeStatusComment: string;
    inventoryStatus: string;
    addCol: { showLine: { val: boolean; display: string; }; };
    allAttachmentBarSettingsComponent: TipAttachmentBarComponent[];
    containerOpened: any;
    copyRecordWIP: boolean;
    disableCopyModalGenerateBtn: boolean;
    numberOfCopies: number;
    copyRecordGenerateList: any[];
    containerCreateMethod: string;
    receiverTransactionQtySum: any;
    associatedRecordQty: number;
    gridListTotal: number;
    associatedContainerQty: number;
    duplicateAssociatedContainerQty: number;
    grandTotal: any;
    dateOfRequalification: Date;
    newShelfLifeExpirationDate: string;
    newRemainingRoomMinutes: number;
    requalifiedBy: string;
    authorizingDocument: string;
    requalificationAttachmentGrp: number;
    mapSource: any;
    isIMTabEdited: boolean;

    isImUpdating: boolean;
    isImCreating: boolean;
    supplierRestrictionObj: SupplierRestrictionObj;
    supplierRestricted: boolean;
    gtLocationList: GtLocationResponseDTO[];
    requalificationCommentText: any;
    newShelfLifeWipExpirationDate: any;
    newLifeLimitExpDate: any;
    requalificationCommentUpdated: boolean;
    copyPRNtoNewRecord: boolean;
    businessUnit: string;
    isBuIndependent: boolean;
    curretnlySelectedInventoryMasterRows: any[];
    qfQuery: any;
    isDataLoading: boolean;
    partNumberOnly: boolean;
    allAttachmentBarSettings: any[];
    risn: any;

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
        this.gtLocations = [];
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
        this.receiverTransactionQtySum = null;
        this.associatedRecordQty = 0;
        this.gridListTotal = 0;
        this.associatedContainerQty = 0;
        this.duplicateAssociatedContainerQty = 0;
        this.grandTotal = this.currentSelectedIM.initialContainerQty != null ? this.currentSelectedIM.initialContainerQty : 0;
    }

    clearRequalificationData() {
        this.dateOfRequalification = new Date();
        this.newShelfLifeExpirationDate = '';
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