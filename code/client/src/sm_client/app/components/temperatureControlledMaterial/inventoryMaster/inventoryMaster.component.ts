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
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';

const DECIMAL_POINT_LIMIT_FOR_INITIAL_QTY = 4;

interface TcmInventoryRequalificationType extends TcmInventoryRequalification {
    currentShelfLifeWipExpirationDate?: string;
    newShelfLifeWipExpirationDate?: string;
}

@Component({
    selector: 'inventory-master',
    templateUrl: './inventoryMaster.html',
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
    copyRecordGeneratorGridContainer: string;
    copyRecordGeneratorGridConfig: TipGridConfig<CopyInventoryRecordDTO>;
    qrImage: HTMLImageElement;
    yesNoModalMessageList: string[];
    receiveNumberWarnMessages: string[];
    selectedInventoryData: TCMInventoryRecordDTOExtenedType[];
    requalificationAttachSettings: TipAttachmentSettings;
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
    @ViewChild('massCommentsEditor') set initMassCommentsEditor(value: DxHtmlEditorComponent) {
        this.domain.massCommentsEditorComponent = value;
    }
    @ViewChild('inventoryMassUpdateAttachement') set initInventoryMassUpdateAttachement(value: TipAttachmentBarComponent) {
        this.domain.inventoryMassUpdateAttachementComponent = value;
    }
    @ViewChild(GridComponent) set initMassListGridComponent(value: GridComponent) {
        this.domain.inventoryMasterMassListGridComponent = value;
    }
    
    constructor(public inventoryMasterService: InventoryMasterService, public domain: InventoryMasterDomain,
        public tipSharedService: TipSharedService, router: Router, private featureFlagService: FeatureFlagService) {
        super('inventorymaster', inventoryMasterService, domain, tipSharedService, router);

        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.domain.isImUpdating = false;
        this.domain.isImCreating = false;
        this.requalificationCommentText = '';
        this.domain.allAttachmentBarSettingsComponent = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.domain.supplierRestricted.set(this.domain.supplierRestrictionObj.supplierRestricted);
        this.inventoryMasterListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_LIST_GRID_CONTAINER;
        this.copyRecordGeneratorGridContainer = GRID_CONTAINERS_GENERIC_NAMES.COPY_RECORD_GENERATOR_GRID_CONTAINER;
        

        this.domain.inventoryMasterMassListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_MASS_LIST_GRID_CONTAINER;
        this.domain.inventoryMasterMassListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_MASS_LIST_GRID_GENERIC_NAME;
        this.domain.massAttachmentGrp = 0;
        if (!this.lang()) {
            this.initLanguage();
        }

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
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.onAfterViewInit();
        this.copyRecordGeneratorGridConfig = this.getCopyRecordGeneratorGridConfig();
        this.setRequalificationAttachmentConfig();
        this.setChangeStatusAttachmentConfig();
        this.getEditorConfigInvMasMemo();
        this.getEditorConfigChangeStatusMemo();
        this.auditTrailComponent.loadComponent();
        this.domain.inventoryMasterMassListGridHelper = new GridHelper(this.tipSharedService.angularDataService,
            this.domain.inventoryMasterMassListGridContainer,
            this.domain.inventoryMasterMassListGenericName,
            this.domain.inventoryMasterMassListGridComponent.getGridInstance());
        this.loadAttachmentSettings();
        this.setupMassUpdateModalDrag();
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
        return !this.isMultipleRowsSelected() && this.domain.pwAdmin().allowInventoryRequalification === 'T' && this.domain.currentSelectedIM().requalificationLimit > 0 && this.domain.currentSelectedIM().requalificationPerformed < this.domain.currentSelectedIM().requalificationLimit;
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
        let canCreate = !this.domain.isScreenReadOnly() && !this.domain.recordEdited;
        // Feature ON: additionally block New while viewing an inactive record.
        if (this.featureFlagService.isEnabled(FeatureFlagKeys.TCM_INV_MASTER_INACTIVE_GUARDS)) {
            canCreate = canCreate && this.domain.currentSelectedIM().rStatus !== 'I';
        }
        return canCreate;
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
    openRequalificationPrompt() {
        this.resetRequalificationData();
        this.domain.massUpdateType = 'requalification';
        this.domain.isLauchedFromHeader = true;
        this.massUpdateRequalificationOpen();
    }

    resetRequalificationData(): void {
         this.domain.newLifeLimitExpDate.set(null);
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

    reactivateWarning() {
        // Feature OFF must equal pre-feature behavior: reactivate directly with no confirmation prompt.
        if (!this.featureFlagService.isEnabled(FeatureFlagKeys.TCM_INV_MASTER_INACTIVE_GUARDS)) {
            this.deleteOrReactivateSelectedRecord();
            return;
        }
        let warningMessage = this.getVariMessage("REACTIVATE_CONFIRMATION_MESSAGE").replace("%1%", this.getVariMessage("INVENTORY_MASTER"));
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
                } else if (e.dataField == 'container') {
                    e.editorOptions.inputAttr = { 'style': 'text-transform: uppercase' };
                    e.editorOptions.onValueChanged = (args) => {
                        e.row.data.container = args.value ? args.value.toUpperCase() : '';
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
    private setupMassUpdateModalDrag(): void {
        const modalDialog = $('#massUpdateRequalificationModal').find('.modal-dialog');
        if (modalDialog.length) {
            (modalDialog as any)?.draggable?.('option', 'handle', '.modal-header, .modal-footer');
        }
    }

    isMultipleRowsSelected(): boolean {
        const selectedRows = this.domain.inventoryMasterListGridComponent?.getGridInstance()?.getSelectedRowsData() || [];
        return selectedRows.length > 1;
    }

    isMassUpdateRadioDisabled(): boolean {
        return !this.domain.requalificationEnabled || this.domain.isLauchedFromHeader || !this.allowRequalification();
    }
    shouldShowContainerQuantity(): boolean {
        return this.domain.massUpdateType !== 'requalification';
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
