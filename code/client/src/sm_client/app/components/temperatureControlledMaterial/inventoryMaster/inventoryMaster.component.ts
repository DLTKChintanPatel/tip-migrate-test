'use strict';
import lodash, { max } from 'lodash';
import moment from 'moment';
import {
    AfterViewInit,
    Component,
    OnDestroy,
    OnInit,
    ViewChild,
    ChangeDetectionStrategy,
    signal,
    computed,
    effect,
    viewChild
} from "@angular/core";
import { RouterModule } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryMasterService } from "./inventoryMaster.service";
import { InventoryMasterDomain, TCMInventoryRecordDTOExtenedType } from "./inventoryMaster.domain";
import { InventoryMasterCommonController } from "./inventoryMasterCommon.controller";
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDateWithoutTime } from 'src/sm_client/app/utils/dateUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { InventoryMasterListService } from './inventoryMasterList/inventoryMasterList.service';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { ModuleSetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model';
import { TcmInventoryRequalification } from 'src/sm_client/app/common/dataservice/domain/tcmInventoryRequalification.model';
import { TCMInventoryDeleteOrReactivateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMInventoryDeleteOrReactivateRequestDTO.model';
import { TipAuditTrailComponent } from '../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { CopyInventoryRecordDTO } from 'src/sm_client/app/common/dataservice/dto/copyInventoryRecordDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { RIIdentificationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIIdentificationRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES, INVENTORY_STATUS_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { TCMInventoryReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMInventoryReportRequestDTO.model';
import { TcmLabelDTO } from 'src/sm_client/app/common/dataservice/dto/tcmLabelDTO.model';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';

const DECIMAL_POINT_LIMIT_FOR_INITIAL_QTY = 4;

interface TcmInventoryRequalificationType extends TcmInventoryRequalification {
    currentShelfLifeWipExpirationDate?: string;
    newShelfLifeWipExpirationDate?: string;
}

@Component({
    selector: 'inventory-master',
    templateUrl: './inventoryMaster.html',
    styleUrls: ['./inventoryMasterList/revised-modal.css'],
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        TipDownloadFileComponent,
        TipDateFieldComponent,
        TipAttachmentBarComponent,
        RouterModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAuditTrailComponent,
        LoginIdFindFormComponent
    ],
})
export class InventoryMasterComponent extends InventoryMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    requalificationCommentText: string;
    inventoryMasterListGridContainer: string;
    inventoryMasterListGridConfig: any;
    inventoryMasterListGenericName: string;
    inventoryMasterListGridHelper: any;
    copyRecordGeneratorGridContainer: string;
    copyRecordGeneratorGridConfig: TipGridConfig<CopyInventoryRecordDTO>;
    showWarningMsgForRequalification = signal<boolean>(false);
    qrImage: HTMLImageElement;
    yesNoModalMessageList: string[];
    receiveNumberWarnMessages: string[];
    selectedInventoryData: TCMInventoryRecordDTOExtenedType[];
    requalificationAttachSettings: TipAttachmentSettings;
    requalificationCommentsAttachmentSettings: TipAttachmentSettings;
    changeStatusAttachmentSettings: TipAttachmentSettings;
    memoEdited: boolean;
    warningMessageYesNoCancel: string;
    associatedRecordValue: string;
    // Toggle switch signals for enhanced modal
    containerQtyActionType = signal<'increase' | 'decrease'>('decrease');
    mechanicalLifeActionType = signal<'increase' | 'decrease'>('decrease');
    handlingLifeActionType = signal<'increase' | 'decrease'>('decrease');

    // Update amount signals for toggle functionality
    mechanicalLifeUpdateAmount = signal<number>(0);

    // ViewChild signals
    copyRecordGeneratorGridComponent = viewChild<GridComponent>(GridComponent);
    inventoryMasterMemoContainerComponent = viewChild<DxHtmlEditorComponent>('inventoryMasterMemoContainer');
    changeStatusMemoContainerComponent = viewChild<DxHtmlEditorComponent>('changeStatusMemoContainer');
    requalificationAttachComponent = viewChild<TipAttachmentBarComponent>('requalificationAttach');
    requalificationCommentsAttachmentComponent = viewChild<TipAttachmentBarComponent>('requalificationCommentsAttachment');
    changeStatusAttachmentComponent = viewChild<TipAttachmentBarComponent>('changeStatusAttachment');
    tipDownloadFileComponent = viewChild<TipDownloadFileComponent>(TipDownloadFileComponent);

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(e: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(e);
    }

    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }

    constructor(public inventoryMasterService: InventoryMasterService, public domain: InventoryMasterDomain,
        public tipSharedService: TipSharedService, public inventoryMasterListService: InventoryMasterListService, router: Router) {
        super('inventorymaster', inventoryMasterService, domain, tipSharedService, router);

        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.domain.isImUpdating = false;
        this.domain.isImCreating = false;
        this.requalificationCommentText = '';
        this.domain.allAttachmentBarSettingsComponent = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.domain.supplierRestricted.set(this.domain.supplierRestrictionObj.supplierRestricted);
        this.inventoryMasterListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_LIST_GRID_CONTAINER;
        this.inventoryMasterListGenericName = GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_LIST_GRID_CONTAINER;
        this.copyRecordGeneratorGridContainer = GRID_CONTAINERS_GENERIC_NAMES.COPY_RECORD_GENERATOR_GRID_CONTAINER;

    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.getImSetup();
        this.getPwAdmin();
        this.activate();
        this.setAccess();
        this.getActiveStatuses();
        this.prepareWarningMessageList();

        // Subscribe to enhanced modal events from list component (JMW-0001.06)
        this.subscribeToEventQueueService(this.domain, 'OPEN_ENHANCED_MASS_UPDATE_MODAL', (data: any) => {

            // Set modal state for mass update launch
            this.modalMode.set(data.mode || 'update');
            this.isModalReadOnly.set(false);
            this.launchedFromHeader.set(false);

            // Initialize modal with current data
            this.populateModalWithCurrentData();

            // Perform initial calculations
            this.recalculateRemainingMechanicalLife();
            this.recalculateHandlingLifeFields();
        });

        // Subscribe to grid selection changes to update header button state
        this.subscribeToEventQueueService(this.domain, 'INVENTORY_MASTER_SELECTION_CHANGED', (data: any) => {
            // Trigger change detection to update canRequalifyFromHeader()
            setTimeout(() => {
                // This will cause Angular to re-evaluate the canRequalifyFromHeader() method
            }, 0);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.onAfterViewInit();
        this.copyRecordGeneratorGridConfig = this.getCopyRecordGeneratorGridConfig();
        this.inventoryMasterListGridConfig = this.getInventoryMasterListGridConfig();
        this.inventoryMasterListGridHelper = new GridHelper(this.tipSharedService.angularDataService,
            this.inventoryMasterListGridContainer,
            this.inventoryMasterListGenericName,
            null);
        this.setRequalificationAttachmentConfig();
        this.setRequalificationCommentsAttachmentConfig();
        this.setChangeStatusAttachmentConfig();
        this.getEditorConfigInvMasMemo();
        this.getEditorConfigChangeStatusMemo();
        this.auditTrailComponent.loadComponent();
    }

    prepareWarningMessageList() {
        this.yesNoModalMessageList = [
            "INVENTORY_ITEM_NUMBER_ASSOCIATED_RECEIVER_IS_COMPLETE_NEEDS_MANUAL_REMOVE_CONTINUE",
            "INVENTORY_ITEM_NUMBER_ASSOCIATED_TO_RECEIVER_WILL_BE_REMOVED_CONTINUE"
    ];

        this.receiveNumberWarnMessages = [
            ...this.yesNoModalMessageList,
            "INVENTORY_ITEM_NUMBER_ASSOCIATED_TO_RECEIVER_WITH_LINKED_NC_CANNOT_BE_DELETED",
            "INVENTORY_ITEM_NUMBER_ASSOCIATED_TO_RECEIVER_WITH_NOT_OPEN_ACTION_CANNOT_BE_DELETED"
    ];
    }

    disableChangeStatus() {
        return !this.domain.currentSelectedIM().inventoryItemNumber || this.domain.currentSelectedIM().statusType == 'OUT' || this.domain.isScreenReadOnly();
    }

    downloadReport(reportType: string) {
        if (this.validateRequestData()) {
            let selectedInventoryList = this.prepParamsForReport();
            
            let inStatusItems = selectedInventoryList.filter(item => item.statusType !== 'OUT');
            let outStatusItems = selectedInventoryList.filter(item => item.statusType === 'OUT');

            if (inStatusItems.length > 0) {
                let params: TCMInventoryReportRequestDTO = {
                    "inventoryList": inStatusItems,
                    "businessUnit": this.userData.businessUnit
                };
                this.tipDownloadFileComponent().downloadFileFromServer({
                    method: 'PUT',
                    name: 'tcm/get' + reportType,
                    fields: params
                });
            }

            if (outStatusItems.length > 0) {
                // Extract transaction SNs from selected inventory items
                let transactionSnList = this.selectedInventoryData
                    .filter(item => item.statusType === 'OUT' && item.transactionSn)
                    .map(item => item.transactionSn.toString());

                if (transactionSnList.length > 0) {
                    let params = {
                        "transactionSnList": transactionSnList,
                        "businessUnit": this.userData.businessUnit
                    };
                    this.tipDownloadFileComponent().downloadFileFromServer({
                        method: 'PUT',
                        name: 'label/printBondingMaterialLabel',
                        fields: params
                    });
                }
            }
        }
    }

    validateRequestData() {
        if (this.domain.currentSelectedIM().inventoryItemNumber) {
            return true;
        } else {
            return false;
        }
    }

    prepParamsForReport(): TcmLabelDTO[] {
        this.selectedInventoryData = [];
        if (!this.tipSharedService.stateInfoService.getCurrentState().includes('inventorymasterlist')) {
            let currentInventoryMasterRecord = lodash.cloneDeep(this.domain.currentSelectedIM());
            this.selectedInventoryData.push(currentInventoryMasterRecord);
        } else {
            this.selectedInventoryData = lodash.cloneDeep(this.domain.curretnlySelectedInventoryMasterRows());
        }
        let selectedInventorySize = lodash.size(this.selectedInventoryData);
        let inventoryList: TcmLabelDTO[] = [];
        for (let inventoryItem = 0; inventoryItem < selectedInventorySize; inventoryItem++) {
            let params: TcmLabelDTO = {
                "inventoryItemNumber":          this.selectedInventoryData[inventoryItem].inventoryItemNumber,
                "description":                  this.selectedInventoryData[inventoryItem].partDesc ?? '',
                "supplier":                     this.selectedInventoryData[inventoryItem].supplier ?? '',
                "supplierName":                 this.selectedInventoryData[inventoryItem].supplierName ?? '',
                "siteCode":                     this.selectedInventoryData[inventoryItem].siteCode ?? '',
                "partNumber":                   this.selectedInventoryData[inventoryItem].partNumber ?? '',
                "dateOfInventory":              this.selectedInventoryData[inventoryItem].dateOfInventory ? moment(this.selectedInventoryData[inventoryItem].dateOfInventory).format("MM/DD/YYYY HH:mm").toString() : '',
                "supplierLotCode":              this.selectedInventoryData[inventoryItem].lotCode ?? '',
                "container":                    this.selectedInventoryData[inventoryItem].container ?? '',
                "materialExpirationDate":       this.selectedInventoryData[inventoryItem].shelfLifeExpirationDate ? moment(this.selectedInventoryData[inventoryItem].shelfLifeExpirationDate).format("MM/DD/YYYY").toString() : '',
                "businessUnit":                 this.userData.businessUnit,
                "remainingRoomMinutes":         this.selectedInventoryData[inventoryItem].remainingRoomMinutes ? this.selectedInventoryData[inventoryItem].remainingRoomMinutes.toString() : '',
                "workOrder":                    this.selectedInventoryData[inventoryItem].workOrder ?? '',
                "poLineNumber":                 this.selectedInventoryData[inventoryItem].poLine ? this.selectedInventoryData[inventoryItem].poLine.toString() : null,
                "poNumber":                     this.selectedInventoryData[inventoryItem].poNumber,
                "receiverNumber":               this.selectedInventoryData[inventoryItem].receiverNumber ?? '',
                "requalificationLimit":         this.selectedInventoryData[inventoryItem].requalificationLimit ? this.selectedInventoryData[inventoryItem].requalificationLimit.toString() : null,
                "requalificationPerformed":     this.selectedInventoryData[inventoryItem].reqLimitByPerformed ? this.selectedInventoryData[inventoryItem].reqLimitByPerformed.toString() : '0',
                "storageLifeExpirationDate":    this.selectedInventoryData[inventoryItem].storageLifeExpirationDate? moment(this.selectedInventoryData[inventoryItem].storageLifeExpirationDate).format("MM/DD/YYYY").toString() : '',
                "remainingHandlingLifeMinutes": this.selectedInventoryData[inventoryItem].remainingHandlingLifeMinutes ? this.selectedInventoryData[inventoryItem].remainingHandlingLifeMinutes.toString() : '',
                "remainingContainerQty":        this.selectedInventoryData[inventoryItem].remainingContainerQty ? this.selectedInventoryData[inventoryItem].remainingContainerQty.toString() : '',
                "handlingLifeMinutes":          this.selectedInventoryData[inventoryItem].handlingLifeMinutes ? this.selectedInventoryData[inventoryItem].handlingLifeMinutes.toString() : '',
                "shelfLifeCalcDateType":        this.selectedInventoryData[inventoryItem].shelfLifeCalcDateType ? this.selectedInventoryData[inventoryItem].shelfLifeCalcDateType : '',
                "statusType":                   this.selectedInventoryData[inventoryItem].statusType ?? ''
               // "dateOfReceiptCompletion": this.selectedInventoryData[inventoryItem].dateOfReceiptCompletion ? moment(this.selectedInventoryData[inventoryItem].dateOfReceiptCompletion).format("MM/DD/YYYY").toString() : ''
            };
            inventoryList.push(params);
        }
        return inventoryList;
    }

    getActiveStatuses() {
        this.inventoryMasterService.getInvAndInInventoryStatuses({ "businessUnit": this.userData.businessUnit })
            .subscribe(data => {
                this.domain.defaultForNewStatus = data.defaultStatus;
            });

        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.tipSharedService.angularDataService.getInventoryStatusByStatusType(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.allInventoryStatusList = data.inventoryStatusList ? data.inventoryStatusList : [];
                    this.domain.activeStatuses.set(this.domain.allInventoryStatusList
                        .filter(row => row.status == INVENTORY_STATUS_TYPES.INV)
                        .map(row => row.title)
                        .sort());
                    this.domain.statusListForChangeStatus.set(this.domain.allInventoryStatusList
                        .filter(row => row.status != INVENTORY_STATUS_TYPES.OUT)
                        .map(row => row.title)
                        .sort());
                    this.domain.allInventoryStatusListForChangeStatus = this.domain.allInventoryStatusList
                        .map(row => row.title)
                        .sort();
                    this.domain.outStatusListForChangeStatus = this.domain.allInventoryStatusList
                        .filter(row => row.status == INVENTORY_STATUS_TYPES.OUT)
                        .map(row => row.title)
                        .sort();
                }
            });
    }

    getImSetup() {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.inventoryMasterService.getTcmImSetup(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.imSetup.set(data.imSetup);
                }
            });
    }

    getPwAdmin() {
        if (!this.domain.pwAdmin() || Object.keys(this.domain.pwAdmin()).length == 0) {
            let params: ModuleSetupRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "moduleType":   'TCM'
            };

            this.inventoryMasterService.getModuleSetupData(params)
                .subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.pwAdmin.set(data.tcmPwadmin);
                    }
                });
        }
    }

    setAccess() {
        if (this.userData.menuAccessMap.TCMfrmInventoryMaster998 && this.userData.menuAccessMap.TCMfrmInventoryMaster998.accessType == 'E') {
            this.domain.isScreenReadOnly.set(false);
        } else {
            this.domain.isScreenReadOnly.set(true);
        }
    }

    setRequalificationAttachmentConfig() {
        this.requalificationAttachSettings = {
            'isViewOnly':          this.domain.isScreenReadOnly() || this.domain.pwAdmin().limitChangeInventoryStatusOnly === 'T',
            'moduleType':          'TCM',
            'canInsertAttachment': true,
            'maxAttachmentSize':   2,
            'allowProprietary':    false,
            'canShowProprietary':  true,
            'businessUnit':        '',
            'attachmentGrp':       0,
            'viewingDoc':          false
        };
        if (this.domain.requalificationAttachmentGrp) {
            this.requalificationAttachSettings.attachmentGrp = this.domain.requalificationAttachmentGrp;
        }
        this.setupAttachBars(this.requalificationAttachSettings);
    }

    saveRequalificationAttachments(attachmentGrp: number) {
        this.domain.requalificationAttachmentGrp = attachmentGrp;
    }

    setChangeStatusAttachmentConfig() {
        this.changeStatusAttachmentSettings = {
            'isViewOnly':          this.domain.isScreenReadOnly() || this.domain.pwAdmin().limitChangeInventoryStatusOnly === 'T',
            'moduleType':          'TCM',
            'canInsertAttachment': true,
            'maxAttachmentSize':   2,
            'allowProprietary':    false,
            'canShowProprietary':  true,
            'businessUnit':        '',
            'attachmentGrp':       0,
            'viewingDoc':          false
        };
        this.changeStatusAttachmentSettings.attachmentGrp = this.domain.currentSelectedIM().changeStatusAttachmentGrp;
        this.setupAttachBars(this.changeStatusAttachmentSettings);
    }

    saveChangeStatusAttachment(attachmentGrp: number) {
        this.domain.currentSelectedIM.update(im => {
            im.changeStatusAttachmentGrp = attachmentGrp;
            return im;
        });
    }

    setRequalificationCommentsAttachmentConfig() {
        this.requalificationCommentsAttachmentSettings = {
            'isViewOnly':          this.domain.isScreenReadOnly() || this.domain.pwAdmin().limitChangeInventoryStatusOnly === 'T',
            'moduleType':          'TCM',
            'canInsertAttachment': true,
            'maxAttachmentSize':   2,
            'allowProprietary':    false,
            'canShowProprietary':  true,
            'businessUnit':        '',
            'attachmentGrp':       0,
            'viewingDoc':          false
        };
        this.setupAttachBars(this.requalificationCommentsAttachmentSettings);
    }

    saveRequalificationCommentsAttachment(attachmentGrp: number) {
        // Save the attachment group for comments section
        // This can be linked to domain if needed
    }

    // Toggle switch methods for enhanced modal
    selectContainerAction(action: 'increase' | 'decrease') {
        this.containerQtyActionType.set(action);
    }

    selectMechanicalAction(action: 'increase' | 'decrease') {
        this.mechanicalLifeActionType.set(action);
        // Trigger calculation when toggle state changes
        this.calculateNewAccumulatedTimeFromUpdate();
    }

    selectHandlingAction(action: 'increase' | 'decrease') {
        this.handlingLifeActionType.set(action);
    }

    /**
     * Handles changes to mechanical life update amount field
     * Triggers recalculation of New Accumulated Time based on toggle state
     */
    onMechanicalLifeUpdateChange(): void {
        this.calculateNewAccumulatedTimeFromUpdate();
    }

    // ===== FUNCTION-BASED UPDATE METHODS FOR SIGNAL BINDINGS =====

    /**
     * Updates mechanicalLifeUpdateValue signal and triggers recalculation
     */
    onMechanicalLifeUpdateValueChange(value: number): void {
        this.mechanicalLifeUpdateValue.set(value);
        this.recalculateRemainingMechanicalLife();
        this.calculateNewAccumulatedTimeFromUpdate();
    }

    /**
     * Updates handlingLifeUpdateValue signal and triggers recalculation
     */
    onHandlingLifeUpdateValueChange(value: number): void {
        this.handlingLifeUpdateValue.set(value);
        this.recalculateHandlingLifeFields();
    }

    /**
     * Updates newRemainingMechanicalLifeMinutes signal
     * Computed signal newAccumulatedTime will auto-update
     */
    onNewRemainingMechanicalLifeMinutesChange(value: number): void {
        this.newRemainingMechanicalLifeMinutes.set(value);
    }

    /**
     * Updates newRemainingHandlingLifeMinutes signal
     * Computed signal newStagingLifeMinutes will auto-update
     */
    onNewRemainingHandlingLifeMinutesChange(value: number): void {
        this.newRemainingHandlingLifeMinutes.set(value);
    }

    /**
     * Updates newLifeLimitExpDate signal and syncs to grid data
     */
    onNewLifeLimitExpDateChange(value: string): void {
        this.newLifeLimitExpDate.set(value);
        this.updateGridDataWithNewLifeLimitExpDate();
    }

    /**
     * Updates modalMode signal (for radio button selection)
     */
    onModalModeChange(value: 'requalification' | 'update'): void {
        this.modalMode.set(value);
    }

    /**
     * Updates mechanicalLifeUpdateAmount signal and triggers calculation
     */
    onMechanicalLifeUpdateAmountChange(value: number): void {
        this.mechanicalLifeUpdateAmount.set(value);
        this.calculateNewAccumulatedTimeFromUpdate();
    }

    /**
     * Updates currentDateOfReceiptCompletion signal
     */
    onCurrentDateOfReceiptCompletionChange(value: string): void {
        this.currentDateOfReceiptCompletion.set(value);
    }

    /**
     * Handles changes to New Life Limit Expiration Date field
     * Updates the mass update grid data with the new value
     */
    // onNewLifeLimitExpDateChange(): void {
    //     this.updateGridDataWithNewLifeLimitExpDate();
    // }

    /**
     * Updates the mass update grid data with the current newLifeLimitExpDate value
     */
    private updateGridDataWithNewLifeLimitExpDate(): void {
        // Update the selected rows in curretnlySelectedInventoryMasterRows
        if (this.domain.curretnlySelectedInventoryMasterRows() && this.domain.curretnlySelectedInventoryMasterRows().length > 0) {
            const lifeLimitExp = this.newLifeLimitExpDate();
            this.domain.curretnlySelectedInventoryMasterRows().forEach((selectedRow) => {
                selectedRow.newLifeLimitExpDate = lifeLimitExp;
            });
        }

        // Clear newLifeLimitExpDate from ALL grid rows first, then update only selected ones
        if (this.domain.inventoryMasterListGridData() && this.domain.curretnlySelectedInventoryMasterRows()) {
            // Clear all rows first
            this.domain.inventoryMasterListGridData().forEach(row => {
                row.newLifeLimitExpDate = null;
            });

            // Update only the currently selected rows
            this.domain.curretnlySelectedInventoryMasterRows().forEach((selectedRow) => {
                const gridRowIndex = this.domain.inventoryMasterListGridData().findIndex(gridRow =>
                    gridRow.inventoryItemNumber === selectedRow.inventoryItemNumber &&
                    gridRow.tcmInventoryPk === selectedRow.tcmInventoryPk
                );

                if (gridRowIndex !== -1) {
                    this.domain.inventoryMasterListGridData()[gridRowIndex].newLifeLimitExpDate = this.newLifeLimitExpDate();
                }
            });
        }
    }

    /**
     * Calculates New Accumulated Time based on update amount and toggle state
     * Formula: New Accumulated Time = (New Mechanical Life Minutes - Remaining Mechanical Life Minutes Update)
     */
    private calculateNewAccumulatedTimeFromUpdate(): void {
        const mechanicalLife = this.mechanicalLifeUpdateValue();
        const updateAmount = this.mechanicalLifeUpdateAmount();

        if (mechanicalLife > 0 && updateAmount > 0) {
            if (this.mechanicalLifeActionType() === 'decrease') {
                // Decrease: New Remaining = Current Remaining - Update Amount
                const newRemaining = Math.max(0, this.newRemainingMechanicalLifeMinutes() - updateAmount);
                // newAccumulatedTime will auto-update via computed signal
                this.newRemainingMechanicalLifeMinutes.set(newRemaining);
            } else if (this.mechanicalLifeActionType() === 'increase') {
                // Increase: New Remaining = Current Remaining + Update Amount
                const newRemaining = this.newRemainingMechanicalLifeMinutes() + updateAmount;
                // newAccumulatedTime will auto-update via computed signal
                this.newRemainingMechanicalLifeMinutes.set(newRemaining);
            }
        }
    }

    openChangeStatusPrompt() {
        this.getMemo();
        this.domain.statusChangedBy.set(this.userData.loginId);
        this.domain.inventoryStatus.set(this.domain.currentSelectedIM().inventoryStatus);
        showModal('#changeStatus');
    }

    changeStatusClickOk() {
        hideModal('#changeStatus');
        this.changeStatus();
    }

    cancelChangeStatus () {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.changeStatusAttachmentComponent() ]);
    }

    changeStatus() {
        TipAttachmentBarComponent.saveAttachmentBars([ this.changeStatusAttachmentComponent() ]).then(() => {
            const params = {
                "inventory":      {
                    "dateRevised": null,
                    "revision": null,
                    "revisedBy": null,
                    "inventoryStatus": null,
                },
                "businessUnit":   this.userData.businessUnit,
                "commentUpdated": true,
                "commentText":    this.domain.changeStatusComment(),
                "isNew":          false
            };

            Object.assign(params.inventory, this.domain.currentSelectedIM());
            params.inventory.dateRevised = new Date();
            params.inventory.revision = this.domain.currentSelectedIM().revision + 1;
            params.inventory.revisedBy = this.domain.statusChangedBy();
            params.inventory.inventoryStatus = this.domain.inventoryStatus();

            this.formateBeforeSaving(params);

            this.inventoryMasterService.saveOrUpdateInventory(params)
                .subscribe((data) => {
                    this.updateDmWhereUsedList(false);
                    this.domain.currentSelectedIM.update(im => Object.assign(im, data.inventory));
                    let index = this.domain.inventoryMasterListGridData().indexOf(this.domain.inventoryMasterListGridData()[this.domain.currentIMIndex]);
                    if (index != -1) {
                        this.domain.inventoryMasterListGridData.update(list => {
                            list[index] = this.domain.currentSelectedIM();
                            return list;
                        });
                    }
                    this.domain.currentInventoryMasterListGridResults.update(results => {
                        results[this.domain.currentIMIndex] = this.domain.currentSelectedIM();
                        return results;
                    });
                    this.domain.allInventoryStatusList.forEach(row => {
                        if (row.title == this.domain.currentSelectedIM().inventoryStatus) {
                            this.domain.currentSelectedIM.update(im => {
                                im.statusType = row.status;
                                return im;
                            });
                        }
                    });
                    this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
                });
        });
    }

    getMemo() {
        if (this.domain.currentSelectedIM().commentMtsn && this.domain.currentSelectedIM().commentMtsn > 0) {
            let params: MemoRequestDTO = {
                "rStatus":      'A',
                "mtsn":         this.domain.currentSelectedIM().commentMtsn,
                "moduleType":   'TCM',
                "businessUnit": this.userData.businessUnit
            };
            this.inventoryMasterService.getMemo(params)
                .subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.changeStatusComment.set(data.memoHtml);
                    }
                });
        } else {
            this.domain.changeStatusComment.set('');
        }
    }

    activate() {
        super.activate();
    }

    prevRecord() {
        if (this.domain.currentInventoryMasterListGridResults() && this.domain.currentInventoryMasterListGridResults().length > 1 && this.domain.currentIMIndex > 0) {
            this.domain.currentIMIndex--;
            this.setRecord(this.domain.currentInventoryMasterListGridResults()[this.domain.currentIMIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentInventoryMasterListGridResults() && this.domain.currentInventoryMasterListGridResults().length > 1 && this.domain.currentIMIndex < this.domain.currentInventoryMasterListGridResults().length - 1) {
            this.domain.currentIMIndex++;
            this.setRecord(this.domain.currentInventoryMasterListGridResults()[this.domain.currentIMIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentInventoryMasterListGridResults() && this.domain.currentInventoryMasterListGridResults().length > 1) {
            this.domain.currentIMIndex = 0;
            this.setRecord(this.domain.currentInventoryMasterListGridResults()[this.domain.currentIMIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentInventoryMasterListGridResults() && this.domain.currentInventoryMasterListGridResults().length > 1) {
            this.domain.currentIMIndex = this.domain.currentInventoryMasterListGridResults().length - 1;
            this.setRecord(this.domain.currentInventoryMasterListGridResults()[this.domain.currentIMIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedIM.set(record);
        this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
    }

    allowFirst() {
        return !this.domain.recordEdited && this.domain.currentIMIndex != 0 && this.domain.currentInventoryMasterListGridResults().length;
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.currentIMIndex != 0 && this.domain.currentInventoryMasterListGridResults().length;
    }

    allowNext() {
        return !this.domain.recordEdited && this.domain.currentIMIndex != this.domain.currentInventoryMasterListGridResults().length - 1 && this.domain.currentInventoryMasterListGridResults().length;
    }

    allowLast() {
        return !this.domain.recordEdited && this.domain.currentIMIndex != this.domain.currentInventoryMasterListGridResults().length - 1 && this.domain.currentInventoryMasterListGridResults().length;
    }

    allowRequalification() {
        // JMW-0001.02: Disable when more than one row is selected on the List grid
        if (this.domain.curretnlySelectedInventoryMasterRows() && this.domain.curretnlySelectedInventoryMasterRows().length > 1) {
            return false;
        }

        return this.domain.pwAdmin().allowInventoryRequalification === 'T' &&
               this.domain.currentSelectedIM().requalificationLimit > 0 &&
               this.domain.currentSelectedIM().requalificationPerformed < this.domain.currentSelectedIM().requalificationLimit;
    }

    canSave() {
        return !this.domain.isScreenReadOnly() && this.domain.recordEdited;
    }

    canCancel() {
        return !this.domain.isScreenReadOnly() && this.domain.recordEdited;
    }

    disableSaveOrCancel() {
        return !this.domain.recordEdited || this.domain.isScreenReadOnly();
    }

    canCreate() {
        return !this.domain.isScreenReadOnly() && !this.domain.recordEdited;
    }

    canDelete() {
        return !this.domain.isScreenReadOnly() && !this.domain.recordEdited;
    }

    disableCopyRecordBtn() {
        return this.tipSharedService.stateInfoService.getCurrentState() != "/app/inventorymaster/inventory" || this.domain.recordEdited || this.domain.isScreenReadOnly() || !this.domain.currentSelectedIM() || !this.domain.currentSelectedIM().tcmInventoryPk || this.domain.pwAdmin().limitChangeInventoryStatusOnly  === 'T';
    }
    saveChanges() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettingsComponent).then(() => {
            this.domain.dispatchEvent('SAVE_CHANGES');
        });
    }

    canEdit() {
        return !(this.domain.isScreenReadOnly() || this.domain.pwAdmin().limitChangeInventoryStatusOnly === 'T');
    }

    /**
     * Check if header requalification button should be enabled (JMW-0001.02)
     * Disabled when multiple rows are selected, enabled for new inventory creation
     */
    canRequalifyFromHeader(): boolean {
        if (!this.canEdit()) return false;

        // Always enable for new inventory creation (check multiple conditions)
        if (this.domain.isImCreating || this.domain.newRecord()) {
            return true;
        }

        // Also enable if current selected record has no primary key (new record)
        if (this.domain.currentSelectedIM() &&
            (!this.domain.currentSelectedIM().tcmInventoryPk || this.domain.currentSelectedIM().tcmInventoryPk === 0)) {
            return true;
        }

        // Enable if no inventory is selected (could be creating new)
        if (!this.domain.currentSelectedIM() || !this.domain.currentSelectedIM().tcmInventoryPk) {
            return true;
        }

        // Check if multiple rows are selected in the grid
        if (this.domain.curretnlySelectedInventoryMasterRows() &&
            this.domain.curretnlySelectedInventoryMasterRows().length > 1) {
            return false;
        }

        return true;
    }

    openRequalificationPrompt() {
        if (!this.domain.currentSelectedIM() || !this.domain.currentSelectedIM().tcmInventoryPk) {
            this.tipSharedService.messageDialogBoxService.show("Please select an inventory record first.", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        this.resetRequalificationData();

        // JMW-0001.07: Launch the Enhanced Modal Design modal for header requalification
        this.openEnhancedRequalificationModal();
    }

    resetRequalificationData(): void {
        this.domain.newLifeLimitExpDate.set("");
        this.domain.newShelfLifeWipExpirationDate.set(undefined);
        this.domain.newRemainingRoomMinutes.set(undefined);
        this.domain.newShelfLifeExpirationDate.set(undefined);
        this.domain.requalificationAttachmentGrp = 0;
        this.requalificationAttachSettings.attachmentGrp = 0;
        this.requalificationCommentText = '';
        this.domain.authorizingDocument.set("");
        this.domain.requalifiedBy.set(this.userData.loginId);
        this.domain.dateOfRequalification.set(new Date());
    }

    getRequalificationMemoText(commentMtsn: number) {
        this.memoEdited = false;
        if (commentMtsn && commentMtsn > 0) {
            let params: MemoRequestDTO = {
                "rStatus":      'A',
                "mtsn":         commentMtsn,
                "moduleType":   'TCM',
                "businessUnit": this.userData.businessUnit
            };
            this.inventoryMasterService.getMemo(params)
                .subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.requalificationCommentText.set(data.memoHtml);
                    }
                });
        } else {
            this.domain.requalificationCommentText.set('');
        }
    }

    openLoginIdFindForm() {
        this.loginIdFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData: LoginIdFindFormEvent) {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.domain.requalifiedBy.set(selectedRowsData[0].loginId);
        }
    }

    cancelRequalification () {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.requalificationAttachComponent() ]);
    }

    saveRequalification(checkCured: boolean = true, updateCured: boolean = false) {
        TipAttachmentBarComponent.saveAttachmentBars([ this.requalificationAttachComponent() ]).then(() => {
            const params = {
                "requalificationRecord": {
                    "tcmInventoryPk":                 this.domain.currentSelectedIM().tcmInventoryPk,
                    "requalifiedBy":                  this.domain.requalifiedBy(),
                    "dateOfRequalification":          this.domain.dateOfRequalification() ? dateToFrmtDate(this.domain.dateOfRequalification()) : "",
                    "authorizingDocument":            this.domain.authorizingDocument(),
                    "currentShelfLifeExpirationDate": dateToFrmtDate(this.domain.currentSelectedIM().shelfLifeExpirationDate),
                    "currrentRemainingRoomMinutes":   this.domain.currentSelectedIM().remaininingRoomMinutes,
                    "newShelfLifeExpirationDate":     dateToFrmtDate(this.domain.newShelfLifeExpirationDate()),
                    "newShelfLifeWipExpirationDate":  this.domain.newShelfLifeWipExpirationDate(),
                    "newRemainingRoomMinutes":        this.domain.newRemainingRoomMinutes(),
                    "newLifeLimitExpDate":            dateToFrmtDate(this.domain.newLifeLimitExpDate()),
                    "currentLifeLimitExpDate":        dateToFrmtDate(this.domain.currentSelectedIM().lifeLimitExpDate),
                    "commentsMtsn":                   0,
                    "rStatus":                        'A',
                    "businessUnit":                   this.userData.businessUnit,
                    "attachmentGrp":                  this.domain.requalificationAttachmentGrp
                },
                "newShelfLifeWipExpirationDate": dateToFrmtDateDetailedWithoutAmPm(this.domain.newShelfLifeWipExpirationDate()),
                "commentText":                   this.requalificationCommentText,
                "commentUpdated":                true,
                "businessUnit":                  this.userData.businessUnit,
                "rStatus":                       'A',
                "checkCured":                    checkCured,
                "updateCured":                   updateCured
            };

            this.formatRequalificationRecord(params.requalificationRecord);

            this.validateRequalificationData(params.requalificationRecord)
                .then(validationData => {
                    if (validationData.data === true) {
                        this.inventoryMasterService.requalifyInventory(params)
                            .subscribe(data => {
                                if (data.message === 'INVALID_LOGIN_ID') {
                                    let warningMessage = this.lang().ENTER_VALID_LOGIN_ID;
                                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    document.getElementById('#requalifiedByInput').focus();
                                } else if (data.message === 'ALLOCATED_MATERIAL_NOT_CURED_YES_NO') {
                                    this.warningMessageYesNoCancel = this.lang()[data.message];
                                    showModal("#warningMessYesNoCancel");
                                } else {
                                    this.updateDmWhereUsedList(true);
                                    hideModal('#requalification');
                                    const newRequalificationPerformed = this.domain.currentSelectedIM().requalificationPerformed + 1;
                                    this.updateCurrentImAfterRequalification('requalificationPerformed', newRequalificationPerformed);
                                    this.updateCurrentImAfterRequalification('shelfLifeExpirationDate', this.domain.newShelfLifeExpirationDate());
                                    this.updateCurrentImAfterRequalification('shelfLifeWipExpirationDate', this.domain.newShelfLifeWipExpirationDate());
                                    this.updateCurrentImAfterRequalification('remainingRoomMinutes', this.domain.newRemainingRoomMinutes());
                                    this.updateCurrentImAfterRequalification('lifeLimitExpDate', this.domain.newLifeLimitExpDate());
                                    this.updateCurrentImAfterRequalification('dateRevised', new Date());
                                    this.updateCurrentImAfterRequalification('revision', this.domain.currentSelectedIM().revision + 1);
                                    this.domain.clearRequalificationData();
                                    this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
                                }
                            });
                    } else {
                        if (validationData.warningMessage) {
                            this.tipSharedService.messageDialogBoxService.show(validationData.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    $(validationData.focusElement).focus();
                                }, 100);
                            });
                        } else {
                            setTimeout(() => {
                                $(validationData.focusElement).focus();
                            }, 100);
                        }
                    }
                });
        });
    }

    updateCurrentImAfterRequalification(key: string, value: any) {
        let index = this.domain.inventoryMasterListGridData().indexOf(this.domain.currentInventoryMasterListGridResults()[this.domain.currentIMIndex]);
        this.domain.currentSelectedIM.update(im => {
            im[key] = value;
            return im;
        });
        if (index != -1) {
            this.domain.inventoryMasterListGridData.update(data => {
                data[index][key] = value;
                return data;
            });
        }
        this.domain.currentInventoryMasterListGridResults.update(results => {
            results[this.domain.currentIMIndex][key] = value;
            return results;
        });
    }

    formatRequalificationRecord(record: TcmInventoryRequalificationType) {
        if (typeof record.currentShelfLifeExpirationDate === 'object') {
            record.currentShelfLifeExpirationDate = dateToFrmtDate(record.currentShelfLifeExpirationDate);
        }

        if (typeof record.newShelfLifeExpirationDate === 'object') {
            record.newShelfLifeExpirationDate = dateToFrmtDate(record.newShelfLifeExpirationDate);
        }

        if (typeof record.currentShelfLifeWipExpirationDate === 'object') {
            record.currentShelfLifeWipExpirationDate = dateToFrmtDateDetailedWithoutAmPm(record.currentShelfLifeWipExpirationDate);
        }

        if (typeof record.newShelfLifeWipExpirationDate === 'object') {
            record.newShelfLifeWipExpirationDate = dateToFrmtDateDetailedWithoutAmPm(record.newShelfLifeWipExpirationDate);
        }

        if (typeof record.newLifeLimitExpDate === 'object') {
            record.newLifeLimitExpDate = dateToFrmtDate(record.newLifeLimitExpDate);
        }

        if (typeof record.currentLifeLimitExpDate === 'object') {
            record.currentLifeLimitExpDate = dateToFrmtDate(record.currentLifeLimitExpDate);
        }
    }

    validateRequalificationData(record: TcmInventoryRequalificationType) {
        const validationPromise = new Promise<any>((resolve, reject) => {
            this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(timeData => {
                let date = frmtDateToDateWithoutTime(timeData.currentDate);
                if (!record.requalifiedBy) {
                    let warningMessage = this.lang().ENTER_VALID_LOGIN_ID;
                    resolve({ "data": false, warningMessage, "focusElement": '#requalifiedByInput' });
                } else if (!record.newShelfLifeExpirationDate) {
                    let warningMessage = this.lang().INVALID_NEW_SHELF_LIFE_EXPIRATION_DATE;
                    resolve({ "data": false, warningMessage, "focusElement": '#newShelfLife' });
                } else if (!record.newShelfLifeWipExpirationDate && record.currentShelfLifeWipExpirationDate) {
                    let warningMessage = this.lang().INVALID_NEW_SHELF_LIFE_WIP_EXPIRATION_DATE;
                    resolve({ "data": false, warningMessage, "focusElement": '#newShelfLifeWip' });
                } else if (!record.newRemainingRoomMinutes) {
                    let warningMessage = this.lang().INVALID_NEW_REMAINING_MECHANICAL_LIFE_MINUTES;
                    resolve({ "data": false, warningMessage, "focusElement": '#newRoomMinutes' });
                } else if (!record.dateOfRequalification) {
                    let warningMessage = this.lang().PLEASE_ENTER_A_DATE_OF_REQUALIFICATION_VALUE;
                    resolve({ "data": false, warningMessage, "focusElement": '#newDateOfRequalification' });
                } else if (record.newShelfLifeExpirationDate && new Date(record.newShelfLifeExpirationDate) < date) {
                    return this.tipSharedService.messageDialogBoxService.show("SHELF_LIFE_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            if (record.newShelfLifeWipExpirationDate && new Date(record.newShelfLifeWipExpirationDate) < date) {
                                return this.tipSharedService.messageDialogBoxService.show("SHELF_LIFE_WIP_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        if (record.newLifeLimitExpDate && new Date(record.newLifeLimitExpDate) < date) {
                                            return this.tipSharedService.messageDialogBoxService.show("LIFE_LIMIT_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                                    resolve({ "data": true });
                                                } else {
                                                    resolve({ "data": false, "focusElement": '#newLifeLimitExpDate' });
                                                }
                                            });
                                        } else {
                                            resolve({ "data": true });
                                        }
                                    } else {
                                        resolve({ "data": false, "focusElement": '#newShelfLifeWip' });
                                    }
                                });
                            } else {
                                if (record.newLifeLimitExpDate && new Date(record.newLifeLimitExpDate) < date) {
                                    return this.tipSharedService.messageDialogBoxService.show("LIFE_LIMIT_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                            resolve({ "data": true });
                                        } else {
                                            resolve({ "data": false, "focusElement": '#newLifeLimitExpDate' });
                                        }
                                    });
                                } else {
                                    resolve({ "data": true });
                                }
                            }
                        } else {
                            resolve({ "data": false, "focusElement": '#newShelfLife' });
                        }
                    });
                } else if (record.newShelfLifeWipExpirationDate && new Date(record.newShelfLifeWipExpirationDate) < date) {
                    return this.tipSharedService.messageDialogBoxService.show("SHELF_LIFE_WIP_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            if (record.newLifeLimitExpDate && new Date(record.newLifeLimitExpDate) < date) {
                                return this.tipSharedService.messageDialogBoxService.show("LIFE_LIMIT_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        resolve({ "data": true });
                                    } else {
                                        resolve({ "data": false, "focusElement": '#newLifeLimitExpDate' });
                                    }
                                });
                            } else {
                                resolve({ "data": true });
                            }
                        } else {
                            resolve({ "data": false, "focusElement": '#newShelfLifeWip' });
                        }
                    });
                } else if (record.newLifeLimitExpDate && new Date(record.newLifeLimitExpDate) < date) {
                    return this.tipSharedService.messageDialogBoxService.show("LIFE_LIMIT_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            resolve({ "data": true });
                        } else {
                            resolve({ "data": false, "focusElement": '#newLifeLimitExpDate' });
                        }
                    });
                } else {
                    resolve({ "data": true });
                }
            });
        });

        return validationPromise;
    }

    requalificationMemoEdit() {
        this.domain.requalificationCommentUpdated = true;
    }

    deleteWarning() {
        let warningMessage = this.getVariMessage("DELETE_RECORD_CONFIRM");
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord();
                }
            });
    }

    deleteOrReactivateSelectedRecord(skipReceiverValidation: boolean = false) {
        let params: TCMInventoryDeleteOrReactivateRequestDTO = {
            "tcmInventoryPk":         this.domain.currentSelectedIM().tcmInventoryPk,
            "businessUnit":           this.userData.businessUnit,
            "risn":                   this.domain.currentSelectedIM().risn,
            "inventoryItemNumber":    this.domain.currentSelectedIM().inventoryItemNumber,
            "skipReceiverValidation": skipReceiverValidation,
            "rStatus":                this.domain.currentSelectedIM().rStatus,
        };

        this.inventoryMasterService.deleteOrReactivateInventory(params).subscribe(data => {
            if (data.message) {
                let warningMessage = "";
                if (this.yesNoModalMessageList.includes(data.message)) {
                    warningMessage = this.populateWarningMessageReplaceableValues(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(result => {
                        if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.deleteOrReactivateSelectedRecord(true);
                        }
                    });
                } else {
                    warningMessage = this.populateWarningMessageReplaceableValues(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.removeFromGrid();
            }
        });
    }

    populateWarningMessageReplaceableValues(message: string) {
        let warningMessage = this.getVariMessage(message);
        if (this.receiveNumberWarnMessages.includes(message)) {
            warningMessage = warningMessage.replace("%1%", this.domain.currentSelectedIM().receiverNumber);
        }
        return warningMessage;
    }

    removeFromGrid() {
        this.domain.currentInventoryMasterListGridResults.update(results => {
            results.splice(this.domain.currentIMIndex, 1);
            return results;
        });
        this.domain.inventoryMasterListGridData.set(
            this.domain.inventoryMasterListGridData().filter(item => !lodash.isEqual(item, this.domain.currentSelectedIM()))
        );
        if (this.domain.currentInventoryMasterListGridResults().length == 0) {
            this.domain.currentIMIndex = 0;
            this.domain.currentSelectedIM.set({});
        } else if (this.domain.currentIMIndex == this.domain.currentInventoryMasterListGridResults().length) {
            this.domain.currentIMIndex--;
            this.setRecord(this.domain.currentInventoryMasterListGridResults()[this.domain.currentIMIndex]);
        } else {
            this.setRecord(this.domain.currentInventoryMasterListGridResults()[this.domain.currentIMIndex]);
        }
        this.domain.createMapSource();
        this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
    }

    // Copy Record Code
    copyRecordBtnClicked() {
        this.domain.clearCopyModalData();
        this.domain.copyPRNtoNewRecord = true;
        this.associatedRecordValue = this.domain.currentSelectedIM().receiverNumber
            ? this.domain.currentSelectedIM().receiverNumber
            : this.domain.currentSelectedIM().workOrder;

        this.getAssociatedrecordNumbers().then(result => {
            this.domain.associatedContainerQty.set(result.associatedContainerQty);
            this.domain.associatedRecordQty.set(result.associatedRecordQty ?? 0);
            this.updateCopyModalCalculation(0, 0); // updates grandTotal value in copy modal
            showModal('#copyRecordModal');
        });
    }

    getAssociatedrecordNumbers() {
        let result = {
            "associatedContainerQty": 0,
            "associatedRecordQty":    0
        };
        if (this.domain.currentSelectedIM().receiverNumber) {
            if (this.domain.currentSelectedIM().risn) {
                let params: RIIdentificationRequestDTO = {
                    "businessUnit": this.userData.businessUnit,
                    "risn":         this.domain.currentSelectedIM().risn
                };
                return firstValueFrom(this.inventoryMasterService.getRIIdent(params)).then(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let transactionList = data.transactList;
                        result.associatedRecordQty = data.riRecord.lotQty;
                        transactionList.forEach(item => {
                            if (!isNullOrEmpty(item.inventoryItemNumber)) {
                                result.associatedContainerQty += item.qtySn;
                                // Excluding double counting the quantity for current Inventory Number
                                // Lot Code, Container, Part Number combination is expected to be Unique in RI Transaction
                                if (item.inventoryItemNumber == this.domain.currentSelectedIM().inventoryItemNumber) {
                                    this.domain.duplicateAssociatedContainerQty = this.domain.currentSelectedIM().initialContainerQty;
                                }
                            }
                        });
                    }
                    return result;
                });
            }
        } else if (this.domain.currentSelectedIM().workOrder) {
            let params = this.getWorkOrderBasedInventoryRecordListQueryParams();
            return firstValueFrom(this.inventoryMasterService.getTcmInventoryList(params))
                .then(data => {
                    if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                        this.warningMessage = data.message;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let inventoryMasterRecords = data.inventoryRecords;
                        result.associatedContainerQty = lodash.max([ result.associatedContainerQty, inventoryMasterRecords.length - 1 ]);
                        if (inventoryMasterRecords.length > 0) {
                            result.associatedRecordQty = data.inventoryRecords[0].workOrderQty;
                        }
                    }
                    return result;
                });
        }
        return new Promise<any>((resolve, reject) => {
            resolve(result);
        });
    }

    getWorkOrderBasedInventoryRecordListQueryParams() {
        let params = {
            "queryType":           "TCM",
            "businessUnit":        this.userData.businessUnit,
            "rStatus":             "A",
            "containerOpened":     this.domain.containerOpened,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap,
            "conditions":          null
        };

        // Prepare conditions for query builder
        let crit = [];
        // Condition for matching Work Order
        crit.push(this.prepareConditionForQueryBuilderParams("817", "31", this.domain.currentSelectedIM().workOrder));

        let q = {
            "conditions": crit
        };

        params.conditions = JSON.stringify(q);

        return params;
    }

    prepareConditionForQueryBuilderParams(columnVal: string, operationVal: string, criteriaVal: string) {
        let tempCondition = {
            columnValue: columnVal,
            operationValue: operationVal,
            criteriaValue: [ criteriaVal ]
        };
        return tempCondition;
    }

    startCopyRecord() {
        let dataGrid = this.copyRecordGeneratorGridComponent().getGridInstance();
        dataGrid.saveEditData().then((e) => {
            let numberOfCopiesValidation = this.validateNumberOfCopies();
            if (numberOfCopiesValidation.validation) {
                hideModal('#copyRecordModal');
                this.domain.copyRecordWIP.set(true);
                this.createIm();

            } else {
                hideModal('#copyRecordModal');
                this.tipSharedService.messageDialogBoxService.show(numberOfCopiesValidation.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    showModal('#copyRecordModal');
                    let rowIndex = numberOfCopiesValidation.duplicateIndex;
                    if (rowIndex >= 0) {
                        let dataGrid = this.copyRecordGeneratorGridComponent().getGridInstance();
                        let cellElement = dataGrid.getCellElement(rowIndex, 'container');
                        dataGrid.focus(cellElement);
                        dataGrid.editCell(rowIndex, 'container');
                        dataGrid.selectRowsByIndexes([ rowIndex ]);
                    }
                });
            }
        });
    }

    validateNumberOfCopies() {
        let minNumber = 1, maxNumber = 999;
        let validateResult = {
            "validation":     true,
            "warningMessage": "",
            "duplicateIndex": -1
        };

        if (Number.isInteger(this.domain.numberOfCopies())) {
            if (!(minNumber <= this.domain.numberOfCopies() && this.domain.numberOfCopies() <= maxNumber)) {
                validateResult.validation = false;
                validateResult.warningMessage = this.getVariMessage("INVALID_NUMERIC_RANGE_MIN_MAX").replace('%1%', minNumber.toString())
                    .replace('%2%', maxNumber.toString());
            } else {
                if (!isNullOrEmpty(this.associatedRecordValue)
                    && this.domain.grandTotal() >  this.domain.associatedRecordQty()) {
                    validateResult.validation = false;
                    validateResult.warningMessage = this.getVariMessage("TOTAL_CONTAINER_QTY_GREATER_THAN_ASSOCIATED_QTY")
                        .replace('%1%', this.domain.grandTotal().toString()).replace('%2%', this.domain.associatedRecordQty().toString());
                } else {
                    let containerList = this.domain.copyRecordGenerateList().map(item => item.container);
                    let duplicateIndex = -1;
                    let containerListSize = containerList.length;

                    for (let index1 = 0; index1 < containerListSize; index1++) {
                        if (containerList[index1] == this.domain.currentSelectedIM().container) {
                            duplicateIndex = duplicateIndex < 0 ? max([ duplicateIndex, index1 ]) : lodash.min([ duplicateIndex, index1 ]);
                        }
                        for (let index2 = index1 + 1; index2 < containerListSize; index2++) {
                            if (containerList[index1] == containerList[index2]) {
                                duplicateIndex = duplicateIndex < 0 ? max([ duplicateIndex, index1 ]) : lodash.min([ duplicateIndex, index1 ]);
                            }
                        }
                    }
                    if (duplicateIndex >= 0) {
                        validateResult.duplicateIndex = duplicateIndex;
                        validateResult.validation = false;
                        validateResult.warningMessage = this.getVariMessage("ONE_OR_MORE_CONTAINER_NUMBERS_DUPLICATE");
                    }
                }
            }
        } else {
            validateResult.validation = false;
            validateResult.warningMessage = this.getVariMessage("INVALID_NUMERIC_FORMAT");
        }
        return validateResult;
    }

    closeCopyModal() {
        this.domain.clearCopyModalData();
    }

    getEditorConfigInvMasMemo() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.inventoryMasterMemoContainerComponent(), editorConfig);
    }

    getEditorConfigChangeStatusMemo() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.changeStatusMemoContainerComponent(), editorConfig);
    }

    generateContainerForCopyInventories() {
        this.checkAndGetNextContainerValue().then(container => {
            let nextAutoIncrementContainer = container;
            let createMethod = this.domain.containerCreateMethod();
            for (let noOfRecord = 1; noOfRecord <= this.domain.numberOfCopies(); noOfRecord++) {
                let container = createMethod == "I" ? nextAutoIncrementContainer : this.domain.currentSelectedIM().container;
                let nextRecord:any = {
                    "recordNumber":        noOfRecord,
                    "initialContainerQty": this.domain.currentSelectedIM().initialContainerQty,
                    "container":           container
                };
                this.domain.copyRecordGenerateList.update(list => [...list, nextRecord]);
                this.updateCopyModalCalculation(0, nextRecord.initialContainerQty);
                if (createMethod == "I") {
                    nextAutoIncrementContainer = this.calculateNextContainerVal(nextAutoIncrementContainer);
                }
            }
            let dataGrid = this.copyRecordGeneratorGridComponent().getGridInstance();
            dataGrid.repaint();
        });
        this.domain.disableCopyModalGenerateBtn.set(true);
    }

    checkAndGetNextContainerValue() {
        if (this.domain.containerCreateMethod() == "I") {
            return this.getNextContainerVal(this.domain.currentSelectedIM().lotCode, this.domain.currentSelectedIM().partNumber);
        } else {
            return new Promise((resolve, reject) => {
                resolve(()=>{
                    return "";
                });
            });
        }
    }

    getCopyRecordGeneratorGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.copyRecordGeneratorGridContainer);
        gridConfig.columns = this.inventoryMasterService.getCopyGeneratorGridListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled":                 false,
            "allowExportSelectedData": false
        };
        gridConfig.columnChooser = {
            "enabled": false
        },
        gridConfig.allowColumnReordering = false;
        gridConfig.scrolling = {
            "mode": 'infinite',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.selection = {
            "mode": 'single'
        },
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow') {
                if (e.dataField == 'initialContainerQty') {
                    e.editorOptions.onValueChanged = (args) => {
                        let value = args.value ? this.convertToProperDecimalValueForQty(args.value) : 0;
                        if (!this.isValidInitialRecordQuantity(value)) {
                            e.cancel = true;
                        } else {
                            this.updateCopyModalCalculation(args.previousValue, value);
                            e.row.data.initialContainerQty = value;
                        }
                    };
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes([ e.rowIndex ]);
        };

        return gridConfig;
    }

    updateCopyModalCalculation(previousValue: number, newValue: number) {
        this.domain.gridListTotal.set(this.convertToProperDecimalValueForQty(this.convertToProperDecimalValueForQty(this.domain.gridListTotal())
            + this.convertToProperDecimalValueForQty(newValue) - this.convertToProperDecimalValueForQty(previousValue)));
        this.domain.grandTotal.set(this.convertToProperDecimalValueForQty(this.convertToProperDecimalValueForQty(this.domain.gridListTotal())
            + this.convertToProperDecimalValueForQty(this.domain.associatedContainerQty())
            + this.convertToProperDecimalValueForQty(this.domain.currentSelectedIM().initialContainerQty)
            - this.convertToProperDecimalValueForQty(this.domain.duplicateAssociatedContainerQty)));
    }

    convertToProperDecimalValueForQty(value: number) {
        return this.convertToProperDecimalValue(value, DECIMAL_POINT_LIMIT_FOR_INITIAL_QTY);
    }

    isValidInitialRecordQuantity(value: number) {
        let warningMessage, minNumber = 0, maxNumber = 10000000000;
        if ( value <= minNumber ) {
            warningMessage = this.getVariMessage("INITIAL_CONTAINER_QUANTITY_MIN").replace('%1%', minNumber.toString());
        } else if ( value >= maxNumber ) {
            warningMessage = this.getVariMessage("INITIAL_CONTAINER_QUANTITY_MAX").replace('%1%', maxNumber.toString());
        }
        if (warningMessage) {
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    showAuditTrail() {
        this.auditTrailComponent.loadComponent().then(element => {
            element.showAuditTrail('TCM', this.domain.currentSelectedIM().tcmInventoryPk, this.userData.businessUnit)
        });
    }

    updateDmWhereUsedList(requalification: boolean): void {
        if (requalification) {
            const settings = this.requalificationAttachComponent().settings();
            this.requalificationAttachSettings = {
                ...settings,
                prevAttachGrp: settings.attachmentGrp,
                attachmentGrp: this.domain.requalificationAttachmentGrp
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.requalificationAttachSettings],
                this.requalificationAttachComponent().attachmentService,
                this.requalificationAttachComponent().lang()
            );
        } else {
            const settings = this.changeStatusAttachmentComponent().settings();
            this.changeStatusAttachmentSettings = {
                ...settings,
                prevAttachGrp: settings.attachmentGrp,
                attachmentGrp: this.domain.currentSelectedIM().changeStatusAttachmentGrp
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.changeStatusAttachmentSettings],
                this.changeStatusAttachmentComponent().attachmentService,
                this.changeStatusAttachmentComponent().lang()
            );
        }
    }

    onTemplateRecordValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        options.setValue(e.value ? e.value.toUpperCase() : '');
    }

    dateToFrmtDateDetailed(date: string) {
        return dateToFrmtDateDetailed(date);
    }

    dateToFrmtDate(date: string) {
        return dateToFrmtDate(date);
    }

    getInventoryMasterListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.inventoryMasterListGridContainer);
        gridConfig.columns = this.inventoryMasterListService.getInventoryMasterMassGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true,
            "allowExportSelectedData": true
        };
        (gridConfig.export as any).texts = {
            "exportTo": "Export",
            "exportAll": "Export All Data",
            "exportSelectedRows": "Export Selected Rows"
        };
        gridConfig.columnChooser = {
            "enabled": true
        };
        (gridConfig.columnChooser as any).mode = "select";
        gridConfig.groupPanel = {
            "visible": true
        };
        (gridConfig.groupPanel as any).emptyPanelText = "Drag a column header here to group by that column";
        gridConfig.headerFilter = {
            "visible": true
        };
        gridConfig.filterRow = {
            "visible": true
        };
        // Search panel configuration
        (gridConfig as any).searchPanel = {
            "visible": true,
            "width": 250,
            "placeholder": "Search all columns...",
            "highlightSearchText": true,
            "searchVisibleColumnsOnly": false
        };
        (gridConfig as any).toolbar = {
            "items": [
                "groupPanel",
                {
                    "location": "after",
                    "widget": "dxButton",
                    "options": {
                        "icon": "trash",
                        "hint": "Delete Selected",
                        "onClick": () => {
                            const gridInstance = this.inventoryMasterListGridHelper?.gridInstance;
                            if (gridInstance) {
                                const selectedRows = gridInstance.getSelectedRowsData();
                                if (selectedRows.length > 0) {
                                    // Add delete functionality here
                                }
                            }
                        }
                    }
                },
                {
                    "location": "after",
                    "widget": "dxButton",
                    "options": {
                        "icon": "save",
                        "hint": "Save Grid Config"
                    }
                },
                {
                    "location": "after",
                    "widget": "dxSelectBox",
                    "options": {
                        "width": 200,
                        "placeholder": "Select..."
                    }
                },
                {
                    "location": "after",
                    "widget": "dxButton",
                    "options": {
                        "icon": "clearformat",
                        "hint": "Clear Filters",
                        "onClick": () => {
                            const gridInstance = this.inventoryMasterListGridHelper?.gridInstance;
                            if (gridInstance) {
                                gridInstance.clearFilter();
                                gridInstance.clearSorting();
                            }
                        }
                    }
                },
                "exportButton",
                "columnChooserButton"
            ]
        };
        // Enable header filter for advanced filtering
        gridConfig.headerFilter = {
            "visible": false,
            "allowSearch": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.onSelectionChanged = (e) => {
            // Clear newLifeLimitExpDate from ALL rows when selection changes
            if (this.domain.inventoryMasterListGridData()) {
                this.domain.inventoryMasterListGridData().forEach((row) => {
                    if (row.newLifeLimitExpDate) {
                        row.newLifeLimitExpDate = null;
                    }
                });
            }

            // Update the domain selection data with current grid selection
            this.domain.curretnlySelectedInventoryMasterRows.set(e.selectedRowsData);

            // Apply current form field value to newly selected rows if form has value
            const lifeLimitExp = this.newLifeLimitExpDate();
            if (lifeLimitExp && e.selectedRowsData.length > 0) {
                e.selectedRowsData.forEach((row) => {
                    const gridRowIndex = this.domain.inventoryMasterListGridData().findIndex(gridRow =>
                        gridRow.inventoryItemNumber === row.inventoryItemNumber &&
                        gridRow.tcmInventoryPk === row.tcmInventoryPk
                    );
                    if (gridRowIndex !== -1) {
                        this.domain.inventoryMasterListGridData.update(data => {
                            data[gridRowIndex].newLifeLimitExpDate = lifeLimitExp;
                            return data;
                        });
                    }
                });
            }
        };
        gridConfig.height = 300;
        return gridConfig;
    }

    // Enhanced Requalification Modal Methods (Bug TFS-2331817)

    // Field calculation signals for enhanced modal
    mechanicalLifeUpdateValue = signal<number>(0);
    handlingLifeUpdateValue = signal<number>(0);
    newRemainingMechanicalLifeMinutes = signal<number>(0);
    newRemainingHandlingLifeMinutes = signal<number>(0);
    newLifeLimitExpDate = signal<string>('');
    isModalReadOnly = signal<boolean>(false);
    launchedFromHeader = signal<boolean>(false);
    modalMode = signal<'requalification' | 'update'>('requalification');
    currentDateOfReceiptCompletion = signal<string>('');

    // Computed signals for calculated values
    newAccumulatedTime = computed(() => {
        const mechanicalLife = this.newRemainingMechanicalLifeMinutes();
        const selectedRows = this.domain.curretnlySelectedInventoryMasterRows();
        if (mechanicalLife && selectedRows && selectedRows.length > 0) {
            return mechanicalLife - (selectedRows[0].remainingRoomMinutes || 0);
        }
        return 0;
    });

    newStagingLifeMinutes = computed(() => {
        const handlingLife = this.newRemainingHandlingLifeMinutes();
        if (handlingLife) {
            return Math.floor(handlingLife * 0.1);
        }
        return 0;
    });

    /**
     * Handles field value changes and triggers recalculations (JMW-0002.01, JMW-0002.02)
     * Provides real-time calculations as user types
     */
    public onFieldValueChange(fieldName: string): void {
        switch (fieldName) {
            case 'mechanicalLifeUpdateValue':
                this.recalculateRemainingMechanicalLife();
                // Also trigger the update-based calculation if amount is set
                this.calculateNewAccumulatedTimeFromUpdate();
                break;
            case 'handlingLifeUpdateValue':
                this.recalculateHandlingLifeFields();
                break;
            case 'newRemainingMechanicalLifeMinutes':
                // Computed signal will auto-update newAccumulatedTime
                break;
            case 'newRemainingHandlingLifeMinutes':
                // Computed signal will auto-update newStagingLifeMinutes
                break;
        }
    }

    /**
     * Recalculates remaining mechanical life and accumulated time (JMW-0002.01)
     */
    private recalculateRemainingMechanicalLife(): void {
        const mechanicalLife = this.mechanicalLifeUpdateValue();
        if (mechanicalLife && mechanicalLife > 0) {
            const currentAccumulatedTime = this.domain.currentSelectedIM()?.accumulatedTime || 0;

            // Calculate new remaining time - newAccumulatedTime will auto-update via computed signal
            this.newRemainingMechanicalLifeMinutes.set(Math.max(0, mechanicalLife - currentAccumulatedTime));
        } else {
            // Clear values when no mechanical life is entered
            this.newRemainingMechanicalLifeMinutes.set(this.domain.currentSelectedIM()?.remaininingRoomMinutes || 0);
        }
    }

    /**
     * Recalculates handling life fields including staging life (JMW-0002.02)
     */
    private recalculateHandlingLifeFields(): void {
        const handlingLife = this.handlingLifeUpdateValue();
        if (handlingLife && handlingLife > 0) {
            const currentAccumulatedTime = this.domain.currentSelectedIM()?.accumulatedTime || 0;
            // New Remaining = New Handling Life - Current Accumulated Time
            // newStagingLifeMinutes will auto-update via computed signal
            this.newRemainingHandlingLifeMinutes.set(Math.max(0, handlingLife - currentAccumulatedTime));
        } else {
            this.newRemainingHandlingLifeMinutes.set(0);
        }
    }

    /**
     * Opens enhanced requalification modal (JMW-0001.01, JMW-0001.07)
     * Radio select defaults to "Requalification" when launched from header - COMPLETELY READ-ONLY
     */
    public openEnhancedRequalificationModal(): void {
        // Reset modal state completely before opening
        this.resetEnhancedModalData();

        // Set modal properties for header launch (JMW requirement: Default to Requalification, read-only)
        this.modalMode.set('requalification');
        this.isModalReadOnly.set(false); // Form fields are read-only when launched from header
        this.launchedFromHeader.set(true);

        // Populate with current data
        this.populateModalWithCurrentData();

        // Trigger calculations to ensure fields are up-to-date
        this.recalculateRemainingMechanicalLife();
        this.recalculateHandlingLifeFields();

        // Open modal
        showModal('#inventoryMassUpdateModal');
    }

    /**
     * Opens enhanced mass update modal (JMW-0001.06)
     * Radio select defaulted to "Update" and editable when launched from list
     */
    public openEnhancedMassUpdateModal(): void {
        // Reset modal state completely before opening
        this.resetEnhancedModalData();

        // Set modal properties for list launch (JMW requirement: Update + editable)
        this.modalMode.set('update');
        this.isModalReadOnly.set(false);
        this.launchedFromHeader.set(false);

        // Populate with current data
        this.populateModalWithCurrentData();

        // Trigger calculations to ensure fields are up-to-date
        this.recalculateRemainingMechanicalLife();
        this.recalculateHandlingLifeFields();

        // Open modal
        showModal('#inventoryMassUpdateModal');
    }

    /**
     * Opens enhanced requalification modal for new inventory creation (writable)
     * Used when creating new inventory and need to set requalification fields
     */
    public openEnhancedRequalificationModalForNewRecord(): void {
        // Reset modal state completely before opening
        this.resetEnhancedModalData();

        // Set modal properties for new record (JMW requirement: Requalification + editable)
        this.modalMode.set('requalification');
        this.isModalReadOnly.set(false); // Form fields are editable for new records
        this.launchedFromHeader.set(false); // Not launched from header, so radio buttons are enabled

        // Populate with current data (or defaults for new record)
        this.populateModalWithCurrentData();

        // Trigger calculations to ensure fields are up-to-date
        this.recalculateRemainingMechanicalLife();
        this.recalculateHandlingLifeFields();

        // Open modal
        showModal('#inventoryMassUpdateModal');
    }

    /**
     * Populates modal fields with current inventory data (JMW-0001.13)
     */
    private populateModalWithCurrentData(): void {
        if (this.domain.currentSelectedIM()) {
            const currentIM = this.domain.currentSelectedIM();

            // Populate basic fields
            this.mechanicalLifeUpdateValue.set(currentIM.roomLifeMinutes || 0);
            this.handlingLifeUpdateValue.set(currentIM.handlingLifeMinutes || 0);
            this.newRemainingMechanicalLifeMinutes.set(currentIM.remaininingRoomMinutes || 0);
            this.newRemainingHandlingLifeMinutes.set(currentIM.remainingHandlingLifeMinutes || 0);
            // newAccumulatedTime and newStagingLifeMinutes are computed signals - they auto-update
            this.newLifeLimitExpDate.set(currentIM.newLifeLimitExpDate || '');

            // Handle date fields safely
            this.currentDateOfReceiptCompletion.set(currentIM.dateOfReceiptCompletion || '');
        }
    }

    /**
     * Handles refresh icon click with ROUTING_REV_MISMATCH_WITH_MFG_PLAN_HEADER prompt (JMW-0001.17, JMW-0001.18)
     * Shows ROUTING_REV_MISMATCH_WITH_MFG_PLAN_HEADER: "Do you wish to recalculate new values on the form based updated values provided?"
     */
    public refreshValues(): void {
        this.tipSharedService.messageDialogBoxService.show(
            this.getVariMessage('RECALCULATE_NEW_VALUES_BASED_ON_UPDATED'),
            this.enums.MESSAGE_DIALOG_BOX.YESNO
        ).then(response => {
            if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                // Continue with refresh when 'Yes' is selected
                this.performRefreshRecalculation();
            }
            // Cancel refresh when 'No' is selected (no action needed - just close prompt)
        });
    }

    private performRefreshRecalculation(): void {
        if (this.mechanicalLifeUpdateValue() > 0) {
            this.recalculateRemainingMechanicalLife();
        }

        if (this.handlingLifeUpdateValue() > 0) {
            this.recalculateHandlingLifeFields();
        }

        this.updateNewShelfLifeExpirationDate();
        this.refreshAllNewDataElements();
    }

    private updateNewShelfLifeExpirationDate(): void {
        if (this.currentDateOfReceiptCompletion) {
            let shelfLifeDays = this.domain.currentSelectedIM()?.shelfLifeDaysWip || 365;

            if (shelfLifeDays > 0) {
                const baseDate = new Date(this.currentDateOfReceiptCompletion());
                baseDate.setDate(baseDate.getDate() + shelfLifeDays);
                this.domain.newShelfLifeExpirationDate.set(dateToFrmtDate(baseDate));
            }
        }
    }

    /**
     * Refreshes all 'New...' data elements based on current form values
     */
    private refreshAllNewDataElements(): void {
        // Refresh New Life Limit Expiration Date if applicable
        if (this.domain.currentSelectedIM()?.lifeLimitExpDate) {
            this.newLifeLimitExpDate.set(this.domain.currentSelectedIM().lifeLimitExpDate);
        }

        // Refresh New Shelf Life WIP Expiration Date if applicable
        if (this.domain.currentSelectedIM()?.shelfLifeWipExpirationDate) {
            this.domain.newShelfLifeWipExpirationDate.set(this.domain.currentSelectedIM().shelfLifeWipExpirationDate);
        }

        // Trigger UI update
        setTimeout(() => {
            // Force Angular change detection
        }, 0);
    }

    /**
     * Handles refresh icon click for Date of Inv./Manufacture/Receipt/Shipped field
     * Shows ROUTING_REV_MISMATCH_WITH_MFG_PLAN_HEADER prompt and updates "New Shelf Life Expiration Date" when 'Yes' is selected
     */
    public refreshDateOfInvManRecShi(): void {
        this.tipSharedService.messageDialogBoxService.show(
            this.getVariMessage('RECALCULATE_NEW_VALUES_BASED_ON_UPDATED'),
            this.enums.MESSAGE_DIALOG_BOX.YESNO
        ).then(response => {
            if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                // Update the "New Shelf Life Expiration Date" when 'Yes' is selected
                this.updateNewShelfLifeExpirationDate();
            }
            // Cancel when 'No' is selected (no action needed)
        });
    }

    /**
     * Handles enhanced modal OK button click (JMW-0002.03)
     */
    public handleEnhancedModalOk(): void {
        if (this.modalMode() === 'requalification') {
            this.performEnhancedRequalification();
        } else {
            this.performEnhancedMassUpdate();
        }
    }

    /**
     * Main enhanced requalification save method called from modal footer (JMW-0002.03)
     */
    public saveEnhancedRequalification(): void {
        if (this.modalMode() === 'requalification') {
            this.performEnhancedRequalification();
        } else {
            this.performEnhancedMassUpdate();
        }
    }

    /**
     * Closes the enhanced modal and resets data
     */
    public closeEnhancedModal(): void {
        // Reset modal data
        this.resetEnhancedModalData();
        // Close the modal using the same method as opening (consistent with showModal usage)
        hideModal('#inventoryMassUpdateModal');
    }

    /**
     * Resets enhanced modal data
     */
    private resetEnhancedModalData(): void {
        this.mechanicalLifeUpdateValue.set(0);
        this.handlingLifeUpdateValue.set(0);
        this.newRemainingMechanicalLifeMinutes.set(0);
        this.newRemainingHandlingLifeMinutes.set(0);
        // newAccumulatedTime and newStagingLifeMinutes are computed signals - they auto-reset
        this.newLifeLimitExpDate.set('');
        this.currentDateOfReceiptCompletion.set('');
    }

    /**
     * Handles successful enhanced save operation
     */
    private handleSuccessfulEnhancedSave(): void {
        // Update the current inventory master record with new values (like original implementation)
        const newRequalificationPerformed = this.domain.currentSelectedIM().requalificationPerformed + 1;
        this.updateCurrentImAfterRequalification('requalificationPerformed', newRequalificationPerformed);

        // Update enhanced fields in current record
        const mechanicalLife = this.mechanicalLifeUpdateValue();
        if (mechanicalLife > 0) {
            this.updateCurrentImAfterRequalification('roomLifeMinutes', mechanicalLife);
            this.updateCurrentImAfterRequalification('remainingRoomMinutes', this.newRemainingMechanicalLifeMinutes());
            this.updateCurrentImAfterRequalification('accumulatedTime', this.newAccumulatedTime());
        }

        const handlingLife = this.handlingLifeUpdateValue();
        if (handlingLife > 0) {
            this.updateCurrentImAfterRequalification('handlingLifeMinutes', handlingLife);
            this.updateCurrentImAfterRequalification('remainingHandlingLifeMinutes', this.newRemainingHandlingLifeMinutes());
            this.updateCurrentImAfterRequalification('stagingLifeMinutes', this.newStagingLifeMinutes());
        }

        // Update traditional fields
        if (this.domain.newShelfLifeExpirationDate()) {
            this.updateCurrentImAfterRequalification('shelfLifeExpirationDate', this.domain.newShelfLifeExpirationDate());
        }
        if (this.domain.newShelfLifeWipExpirationDate()) {
            this.updateCurrentImAfterRequalification('shelfLifeWipExpirationDate', this.domain.newShelfLifeWipExpirationDate());
        }
        const lifeLimitExp = this.newLifeLimitExpDate();
        if (lifeLimitExp) {
            this.updateCurrentImAfterRequalification('lifeLimitExpDate', lifeLimitExp);
        }

        // Update revision and date
        this.updateCurrentImAfterRequalification('dateRevised', new Date());
        this.updateCurrentImAfterRequalification('revision', this.domain.currentSelectedIM().revision + 1);

        // Clear requalification data and dispatch event
        this.domain.clearRequalificationData();
        this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');

        // Reset modal state flags for next use
        this.isModalReadOnly.set(false);
        this.launchedFromHeader.set(false);
        this.modalMode.set('requalification');

        // Refresh grid data if available (without closing modal here - handled separately)
        if (this.domain.inventoryMasterListGridData() && this.domain.inventoryMasterListGridData().length > 0) {
            this.activate();
        }
    }

    /**
     * Performs enhanced requalification save (JMW-0002.03)
     */
    private performEnhancedRequalification(): void {
        const requalificationData = this.buildEnhancedRequalificationRequest();

        firstValueFrom(this.inventoryMasterService.requalifyInventory(requalificationData))
            .then((response) => {
                if (response && response.message === 'INVALID_LOGIN_ID') {
                    let warningMessage = this.lang().ENTER_VALID_LOGIN_ID;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (response && response.message === 'ALLOCATED_MATERIAL_NOT_CURED_YES_NO') {
                    this.warningMessageYesNoCancel = this.lang()[response.message];
                    // For enhanced modal, show the warning in a different way since we don't have the yes/no modal
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessageYesNoCancel, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    // Success case - no specific error messages
                    this.updateDmWhereUsedList(true);
                    this.handleSuccessfulEnhancedSave();
                    this.closeEnhancedModal();
                    this.tipSharedService.messageDialogBoxService.show('Requalification completed successfully', this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            })
            .catch((error) => {
                this.tipSharedService.messageDialogBoxService.show('Error during requalification: ' + error.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
    }

    /**
     * Performs enhanced mass update save (JMW-0002.04)
     */
    private performEnhancedMassUpdate(): void {
        const massUpdateData = this.buildEnhancedMassUpdateRequest();

        firstValueFrom(this.inventoryMasterListService.massUpdateInventoryList(massUpdateData))
            .then((response) => {
                if (response && response.updatedInfo && response.updatedInfo.length > 0) {
                    this.handleSuccessfulEnhancedSave();
                    this.closeEnhancedModal();
                    this.tipSharedService.messageDialogBoxService.show('Mass update completed successfully', this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.tipSharedService.messageDialogBoxService.show('Mass update failed', this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            })
            .catch((error) => {
                this.tipSharedService.messageDialogBoxService.show('Error during mass update: ' + error.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
    }

    /**
     * Builds enhanced requalification request with all new fields
     */
    private buildEnhancedRequalificationRequest(): any {
        const params = {
            "requalificationRecord": {
                "tcmInventoryPk":                 this.domain.currentSelectedIM()?.tcmInventoryPk,
                "requalifiedBy":                  this.domain.requalifiedBy() || this.userData.loginId,
                "dateOfRequalification":          this.domain.dateOfRequalification() ? dateToFrmtDate(this.domain.dateOfRequalification()) : dateToFrmtDate(new Date()),
                "authorizingDocument":            this.domain.authorizingDocument() || '',
                "currentShelfLifeExpirationDate": dateToFrmtDate(this.domain.currentSelectedIM()?.shelfLifeExpirationDate),
                "currrentRemainingRoomMinutes":   this.domain.currentSelectedIM()?.remaininingRoomMinutes,
                "newShelfLifeExpirationDate":     this.domain.newShelfLifeExpirationDate() ? dateToFrmtDate(this.domain.newShelfLifeExpirationDate()) : null,
                "newShelfLifeWipExpirationDate":  this.domain.newShelfLifeWipExpirationDate(),
                "newRemainingRoomMinutes":        this.newRemainingMechanicalLifeMinutes(),
                "newLifeLimitExpDate":            this.newLifeLimitExpDate() ? dateToFrmtDate(this.newLifeLimitExpDate()) : null,
                "currentLifeLimitExpDate":        dateToFrmtDate(this.domain.currentSelectedIM()?.lifeLimitExpDate),
                "commentsMtsn":                   0,
                "rStatus":                        'A',
                "businessUnit":                   this.userData.businessUnit,
                "attachmentGrp":                  this.domain.requalificationAttachmentGrp,
                // Enhanced fields (Bug TFS-2331817)
                "newMechanicalLifeMinutes":       this.mechanicalLifeUpdateValue() || 0,
                "newHandlingLifeMinutes":         this.handlingLifeUpdateValue() || 0,
                "newAccumulatedTime":             this.newAccumulatedTime() || 0,
                "newStagingLifeMinutes":          this.newStagingLifeMinutes() || 0,
                "requalificationMode":            this.modalMode()?.toUpperCase() || 'REQUALIFICATION',
                "newRemainingMechanicalLifeMinutes": this.newRemainingMechanicalLifeMinutes(),
                "newRemainingHandlingLifeMinutes": this.newRemainingHandlingLifeMinutes(),
                "launchedFromHeader":             this.launchedFromHeader() ? 'Y' : 'N'
            },
            "newShelfLifeWipExpirationDate": this.domain.newShelfLifeWipExpirationDate() ? dateToFrmtDateDetailedWithoutAmPm(this.domain.newShelfLifeWipExpirationDate()) : null,
            "commentText":                   this.domain.requalificationCommentText() || '',
            "commentUpdated":                true,
            "businessUnit":                  this.userData.businessUnit,
            "rStatus":                       'A',
            "checkCured":                    true,
            "updateCured":                   false
        };

        // Format the requalification record (same as original method)
        this.formatRequalificationRecord(params.requalificationRecord);

        return params;
    }

    /**
     * Builds enhanced mass update request with all new fields (Bug TFS-2331817)
     */
    private buildEnhancedMassUpdateRequest(): any {
        const selectedInventoryPks = (this.domain.curretnlySelectedInventoryMasterRows() || [this.domain.currentSelectedIM()])
            .map(item => item.tcmInventoryPk)
            .filter(pk => pk != null);

        return {
            "businessUnit": this.userData.businessUnit,
            "massUpdateType": this.modalMode(),
            "inverntoryPkList": selectedInventoryPks,
            "commentUpdated": true,
            "massComments": this.domain.requalificationCommentText() || '',
            "attachmentGroup": this.domain.requalificationAttachmentGrp || 0,

            // Enhanced Modal Fields (Bug TFS-2331817)
            "newMechanicalLifeMinutes": this.mechanicalLifeUpdateValue() || 0,
            "newHandlingLifeMinutes": this.handlingLifeUpdateValue() || 0,
            "newAccumulatedTime": this.newAccumulatedTime() || 0,
            "newStagingLifeMinutes": this.newStagingLifeMinutes() || 0,
            "newLifeLimitExpDate": this.newLifeLimitExpDate() ? dateToFrmtDate(this.newLifeLimitExpDate()) : null,
            "newRemainingMechanicalLifeMinutes": this.newRemainingMechanicalLifeMinutes(),
            "newRemainingHandlingLifeMinutes": this.newRemainingHandlingLifeMinutes(),
            "newShelfLifeExpirationDate": this.domain.newShelfLifeExpirationDate() ? dateToFrmtDate(this.domain.newShelfLifeExpirationDate()) : null,
            "newShelfLifeWipExpirationDate": this.domain.newShelfLifeWipExpirationDate() ? dateToFrmtDateDetailedWithoutAmPm(this.domain.newShelfLifeWipExpirationDate()) : null,
            "newStorageLifeExpirationDate": this.domain.newStorageLifeExpirationDate() ? dateToFrmtDate(this.domain.newStorageLifeExpirationDate()) : null,
            "newRemainingRoomMinutes": this.domain.newRemainingRoomMinutes() || 0,
            "dateOfRequalification": this.domain.dateOfRequalification() ? dateToFrmtDate(this.domain.dateOfRequalification()) : null,
            "massReasonForAdjustmentOfContainerQty": this.massReasonForAdjustmentOfContainerQty
        };
    }

    // ===== HELPER METHODS FOR TEMPLATE SIGNAL UPDATES =====
    // Angular templates cannot use arrow functions, so we need component methods

    updateInventoryItemNumber(value: any): void {
        this.domain.currentSelectedIM.update(v => ({...v, inventoryItemNumber: value}));
    }

    updateLifeLimitExpDate(value: any): void {
        this.domain.currentSelectedIM.update(v => ({...v, lifeLimitExpDate: value}));
    }

    updateLotCode(value: any): void {
        this.domain.currentSelectedIM.update(v => ({...v, lotCode: value}));
    }

    updateContainer(value: any): void {
        this.domain.currentSelectedIM.update(v => ({...v, container: value}));
    }

    updatePartNumber(value: any): void {
        this.domain.currentSelectedIM.update(v => ({...v, partNumber: value}));
    }

    updateInitialContainerQty(value: any): void {
        this.domain.currentSelectedIM.update(v => ({...v, initialContainerQty: value}));
    }

    updatePurchasingUom(value: any): void {
        this.domain.currentSelectedIM.update(v => ({...v, purchasingUom: value}));
    }

    updateItemMasterUom(value: any): void {
        this.domain.currentSelectedIM.update(v => ({...v, itemMasterUom: value}));
    }

}
