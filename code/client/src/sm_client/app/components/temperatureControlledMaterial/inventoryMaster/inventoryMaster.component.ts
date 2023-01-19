'use strict';
import lodash, { max } from 'lodash';
import moment from 'moment';
import QRCode from 'qrcode';
import { AfterViewInit, Component, OnDestroy, OnInit, Type, ViewChild } from "@angular/core";
import { InventoryMasterService } from "./inventoryMaster.service";
import { InventoryMasterDomain } from "./inventoryMaster.domain";
import { InventoryMasterCommonController } from "./inventoryMasterCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDateWithoutTime } from 'src/sm_client/app/utils/dateUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GtLocationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import loginIdFindFormComponent from '../../common/loginIdFindForm/loginIdFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from '../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TipDownloadFileComponent } from '../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { TCMInventoryFindFormQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryFindFormQueryRequestDTO.model';
import { ModuleSetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model';
import { TcmInventoryRequalification } from 'src/sm_client/app/common/dataservice/domain/tcmInventoryRequalification.model';
import { TCMInventoryDeleteOrReactivateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMInventoryDeleteOrReactivateRequestDTO.model';
import { TipAuditTrailComponent } from '../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';

const DECIMAL_POINT_LIMIT_FOR_INITIAL_QTY = 4;

interface TcmInventoryRequalificationType extends TcmInventoryRequalification {
    currentShelfLifeWipExpirationDate?: string;
    newShelfLifeWipExpirationDate?: string;
}

@Component({
    selector: 'inventory-master',
    templateUrl: './inventoryMaster.html'
})
export class InventoryMasterComponent extends InventoryMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    requalificationCommentText: string;
    inventoryMasterListGridContainer: string;
    copyRecordGeneratorGridContainer: string;
    copyRecordGeneratorGridConfig: TipGridConfig<any>;
    qrOpts: { margin: number; };
    qrImage: HTMLImageElement ;
    yesNoModalMessageList: string[];
    receiveNumberWarnMessages: string[];
    selectedInventoryData: any[];
    gtLocationList: GtLocationResponseDTO[];
    requalificationAttachSettings: TipAttachmentSettings;
    changeStatusAttachmentSettings: TipAttachmentSettings;
    record: any;
    scope: any;
    memoEdited: boolean;
    warningMessageYesNoCancel: any;
    associatedRecordValue: any;

    @ViewChild(GridComponent) copyRecordGeneratorGridComponent: GridComponent;
    @ViewChild("inventoryMasterMemoContainer") inventoryMasterMemoContainerComponent: DxHtmlEditorComponent;
    @ViewChild("changeStatusMemoContainer") changeStatusMemoContainerComponent: DxHtmlEditorComponent;
    @ViewChild('requalificationAttach') requalificationAttachComponent: TipAttachmentBarComponent;
    @ViewChild('changeStatusAttachment') changeStatusAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(e: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(e);
    }

    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }
    
    constructor(public inventoryMasterService: InventoryMasterService, public domain: InventoryMasterDomain, 
        public tipSharedService: TipSharedService) {
        super('inventorymaster', inventoryMasterService, domain, tipSharedService);

        this.userData = this.tipSharedService.dataService.getUser().getUserData();
        this.domain.isImUpdating = false;
        this.domain.isImCreating = false;
        this.requalificationCommentText = '';
        this.domain.allAttachmentBarSettingsComponent = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.domain.supplierRestricted = this.domain.supplierRestrictionObj.supplierRestricted;
        this.inventoryMasterListGridContainer = this.enums.INVENTORY_MASTER_LIST_GRID_CONTAINER;
        this.copyRecordGeneratorGridContainer = this.enums.COPY_RECORD_GENERATOR_GRID_CONTAINER;
        
        if (!this.vari) {
            this.initLanguage();
        }
        tipSharedService.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.tipSharedService.dataService.returnLanguage();
        });

        this.qrOpts = {
            "margin": 1,
        };
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.getImSetup();
        this.getPwAdmin(); //TODO:
        this.activate();
        this.setAccess();
        this.getActiveStatuses();
        this.prepareWarningMessageList();
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.copyRecordGeneratorGridConfig = this.getCopyRecordGeneratorGridConfig();
        this.setRequalificationAttachmentConfig();
        this.setChangeStatusAttachmentConfig();
        this.qrImage = $("#inventorymaster-qrcode")[0] as HTMLImageElement;
        this.qrImage.src = "";
    }

    prepareWarningMessageList() {
        this.yesNoModalMessageList = [
            "INVENTORY_ITEM_NUMBER_ASSOCIATED_RECEIVER_IS_COMPLETE_NEEDS_MANUAL_REMOVE_CONTINUE",
            "INVENTORY_ITEM_NUMBER_ASSOCIATED_TO_RECEIVER_WILL_BE_REMOVED_CONTINUE",
        ];

        this.receiveNumberWarnMessages = [
            ...this.yesNoModalMessageList,
            "INVENTORY_ITEM_NUMBER_ASSOCIATED_TO_RECEIVER_WITH_LINKED_NC_CANNOT_BE_DELETED",
            "INVENTORY_ITEM_NUMBER_ASSOCIATED_TO_RECEIVER_WITH_NOT_OPEN_ACTION_CANNOT_BE_DELETED",
        ];
    }

    disableChangeStatus() {
        return !this.domain.currentSelectedIM.inventoryItemNumber || this.domain.currentSelectedIM.statusType == 'OUT' || this.domain.isScreenReadOnly;
    }

    downloadReport(reportType: string) {
        if (this.validateRequestData()) {
            let selectedInventoryList = this.prepParamsForReport();
            let params =  {
                "inventoryList": selectedInventoryList,
                "businessUnit":  this.userData.businessUnit
            };
            this.tipDownloadFileComponent.downloadFileFromServer({method: 'PUT', name: 'tcm/get' + reportType, fields: params});
        }
    }

    validateRequestData() {
        if (this.domain.currentSelectedIM.inventoryItemNumber) {
            return true;
        } else {
            return false;
        }
    }

    prepParamsForReport() {
        this.selectedInventoryData = [];
        if (!this.tipSharedService.stateInfoService.getCurrentState().includes('inventorymasterlist')) {
            let currentInventoryMasterRecord = lodash.cloneDeep(this.domain.currentSelectedIM);
            this.selectedInventoryData.push(currentInventoryMasterRecord);
        } else {
            this.selectedInventoryData = lodash.cloneDeep(this.domain.curretnlySelectedInventoryMasterRows);
        }
        let selectedInventorySize = lodash.size(this.selectedInventoryData);
        let inventoryList = [];
        for (let inventoryItem = 0; inventoryItem < selectedInventorySize; inventoryItem++) {
            let params = {} as any; //TODO:
            params.inventoryItemNumber = this.selectedInventoryData[inventoryItem].inventoryItemNumber;
            params.description = this.selectedInventoryData[inventoryItem].partDesc ? this.selectedInventoryData[inventoryItem].partDesc : '';
            params.supplier = this.selectedInventoryData[inventoryItem].supplier ? this.selectedInventoryData[inventoryItem].supplier : '';
            params.siteCode = this.selectedInventoryData[inventoryItem].siteCode ? this.selectedInventoryData[inventoryItem].siteCode : '';
            params.partNumber = this.selectedInventoryData[inventoryItem].partNumber ? this.selectedInventoryData[inventoryItem].partNumber : '';
            params.dateOfInventory = this.selectedInventoryData[inventoryItem].dateOfInventory ? moment(this.selectedInventoryData[inventoryItem].dateOfInventory).format("MM/DD/YYYY HH:mm").toString() : '';
            params.supplierLotCode = this.selectedInventoryData[inventoryItem].lotCode ? this.selectedInventoryData[inventoryItem].lotCode : '';
            params.container = this.selectedInventoryData[inventoryItem].container ? this.selectedInventoryData[inventoryItem].container : '';
            params.materialExpirationDate = this.selectedInventoryData[inventoryItem].shelfLifeExpirationDate ? moment(this.selectedInventoryData[inventoryItem].shelfLifeExpirationDate).format("MM/DD/YYYY").toString() : '';
            params.businessUnit = this.userData.businessUnit;
            params.remainingRoomMinutes = this.selectedInventoryData[inventoryItem].remainingRoomMinutes === null ? '' : this.selectedInventoryData[inventoryItem].remainingRoomMinutes;
            params.workOrder = this.selectedInventoryData[inventoryItem].workOrder ? this.selectedInventoryData[inventoryItem].workOrder : '';
            params.poLineNumber = this.selectedInventoryData[inventoryItem].poLine;
            params.poNumber = this.selectedInventoryData[inventoryItem].poNumber;
            params.receiverNumber = this.selectedInventoryData[inventoryItem].receiverNumber ? this.selectedInventoryData[inventoryItem].receiverNumber : '';
            params.dateOfReceiptCompletion = this.selectedInventoryData[inventoryItem].dateOfReceiptCompletion ? moment(this.selectedInventoryData[inventoryItem].dateOfReceiptCompletion).format("MM/DD/YYYY").toString() : '';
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
                    this.domain.activeStatuses = this.domain.allInventoryStatusList
                        .filter(row => row.status == this.enums.INVENTORY_STATUS_TYPES.INV)
                        .map(row => row.title)
                        .sort();
                    this.domain.statusListForChangeStatus = this.domain.allInventoryStatusList
                        .filter(row => row.status != this.enums.INVENTORY_STATUS_TYPES.OUT)
                        .map(row => row.title)
                        .sort();
                    this.domain.allInventoryStatusListForChangeStatus = this.domain.allInventoryStatusList
                        .map(row => row.title)
                        .sort();
                    this.domain.outStatusListForChangeStatus = this.domain.allInventoryStatusList
                        .filter(row => row.status == this.enums.INVENTORY_STATUS_TYPES.OUT)
                        .map(row => row.title)
                        .sort();
                }
            });
    }

    getImSetup() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        this.inventoryMasterService.getTcmImSetup(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.imSetup = data.imSetup;
                }
            });
    }

    loadGtLocationList() {
        if (!this.domain.gtLocationList || this.domain.gtLocationList.length == 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "status":       "A",
            };
            this.tipSharedService.angularDataService.listStockRoomLocation(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal('#warningMess');
                    } else {
                        this.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList.unshift({});
                    }
                });
        }
    }

    getPwAdmin() {
        if (!this.domain.pwAdmin || Object.keys(this.domain.pwAdmin).length == 0) {
            let params: ModuleSetupRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "moduleType":   'TCM'
            };

            this.inventoryMasterService.getModuleSetupData(params)
                .subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        // TODO:
                        this.domain.pwAdmin = data.tcmPwadmin;
                        // $('#inventoryMasterMemo').attr('contenteditable', data.tcmPwadmin.limitChangeInventoryStatusOnly === 'F');
                        // $('#changeStatusMemo').attr('contenteditable', data.tcmPwadmin.limitChangeInventoryStatusOnly === 'F');
                    }
                });
        }
    }

    setAccess() {
        if (this.userData.menuAccessMap.TCMfrmInventoryMaster998 && this.userData.menuAccessMap.TCMfrmInventoryMaster998.accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    setRequalificationAttachmentConfig() {
        this.requalificationAttachSettings = {
            'isViewOnly':          this.domain.isScreenReadOnly || this.domain.pwAdmin.limitChangeInventoryStatusOnly === 'T',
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
            'isViewOnly':          this.domain.isScreenReadOnly || this.domain.pwAdmin.limitChangeInventoryStatusOnly === 'T',
            'moduleType':          'TCM',
            'canInsertAttachment': true,
            'maxAttachmentSize':   2,
            'allowProprietary':    false,
            'canShowProprietary':  true,
            'businessUnit':        '',
            'attachmentGrp':       0,
            'viewingDoc':          false
        };
        this.changeStatusAttachmentSettings.attachmentGrp = this.domain.currentSelectedIM.changeStatusAttachmentGrp;
        this.setupAttachBars(this.changeStatusAttachmentSettings);
    }

    saveChangeStatusAttachment(attachmentGrp: number) {
        this.domain.currentSelectedIM.changeStatusAttachmentGrp = attachmentGrp;
    }

    openChangeStatusPrompt() {
        this.getMemo();
        this.domain.statusChangedBy = this.userData.loginId;
        this.domain.inventoryStatus = this.domain.currentSelectedIM.inventoryStatus;
        showModal('#changeStatus');
    }

    changeStatusClickOk() {
        hideModal('#changeStatus');
        this.changeStatus();
    }

    cancelChangeStatus () {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.changeStatusAttachmentComponent ]);
    }

    changeStatus() {
        TipAttachmentBarComponent.saveAttachmentBars([ this.changeStatusAttachmentComponent ]).then(() => {
            const params = {
                "inventory":      {
                    "dateRevised": null,
                    "revision": null,
                    "revisedBy": null,
                    "inventoryStatus": null,
                },
                "businessUnit":   this.userData.businessUnit,
                "commentUpdated": true,
                "commentText":    this.domain.changeStatusComment,
                "isNew":          false
            };

            Object.assign(params.inventory, this.domain.currentSelectedIM);
            params.inventory.dateRevised = new Date();
            params.inventory.revision = this.domain.currentSelectedIM.revision + 1;
            params.inventory.revisedBy = this.domain.statusChangedBy;
            params.inventory.inventoryStatus = this.domain.inventoryStatus;

            this.formateBeforeSaving(params);

            this.inventoryMasterService.saveOrUpdateInventory(params)
                .subscribe((data) => {
                    Object.assign(this.domain.currentSelectedIM, data.inventory);
                    let index = this.domain.inventoryMasterListGridData.indexOf(this.domain.inventoryMasterListGridData[this.domain.currentIMIndex]);
                    if (index != -1) {
                        this.domain.inventoryMasterListGridData[index] = this.domain.currentSelectedIM;
                    }
                    this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex] = this.domain.currentSelectedIM;
                    this.domain.allInventoryStatusList.forEach(row => {
                        if (row.title == this.domain.currentSelectedIM.inventoryStatus) {
                            this.domain.currentSelectedIM.statusType = row.status;
                        }
                    });
                    this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
                });
        });
    }

    formateBeforeSaving(params) {
        if (!params.inventory.dateRevised) {
            params.inventory.dateRevised = dateToFrmtDateDetailed(new Date());
        }

        if (this.domain.recordEdited && !this.domain.newRecord) {
            params.inventory.revision++;
            params.inventory.revisedBy = this.userData.loginId;
        }

        if (this.domain.newRecord) {
            if (!params.inventory.dateOfInventory) {
                params.inventory.dateOfInventory = dateToFrmtDateDetailedWithoutAmPm(new Date());
            }
            if (!params.inventory.shelfLifeExpirationDate && this.record.shelfLife) {
                params.inventory.shelfLifeExpirationDate = dateToFrmtDate(new Date(moment().add(this.record.shelfLife, 'days').toString()));
            }
        }

        if (typeof params.inventory.dateOfInventory === 'object') {
            params.inventory.dateOfInventory = dateToFrmtDateDetailedWithoutAmPm(params.inventory.dateOfInventory);
        }

        if (typeof params.inventory.dateRevised === 'object') {
            params.inventory.dateRevised = dateToFrmtDateDetailed(params.inventory.dateRevised);
        }

        if (typeof params.inventory.shelfLifeExpirationDate === 'object') {
            params.inventory.shelfLifeExpirationDate = dateToFrmtDate(params.inventory.shelfLifeExpirationDate);
        } else if (isNullOrEmpty(params.inventory.shelfLifeExpirationDate)) {
            params.inventory.shelfLifeExpirationDate = null;
        }

        if (typeof params.inventory.dateReceiverCompleted === 'object') {
            params.inventory.dateReceiverCompleted = dateToFrmtDateDetailed(params.inventory.dateReceiverCompleted);
        }

        if (typeof params.inventory.manufactureDate === 'object') {
            params.inventory.manufactureDate = dateToFrmtDate(params.inventory.manufactureDate);
        }

        if (typeof params.inventory.shelfLifeWipExpirationDate === 'object') {
            params.inventory.shelfLifeWipExpirationDate = dateToFrmtDateDetailedWithoutAmPm(params.inventory.shelfLifeWipExpirationDate);
        }

        if (typeof params.inventory.dateContainerOpened === 'object') {
            params.inventory.dateContainerOpened = dateToFrmtDateDetailed(params.inventory.dateContainerOpened);
        }

        if (typeof params.inventory.lifeLimitExpDate === 'object') {
            params.inventory.lifeLimitExpDate = dateToFrmtDate(params.inventory.lifeLimitExpDate);
        }
    }

    getMemo() {
        if (this.domain.currentSelectedIM.commentMtsn && this.domain.currentSelectedIM.commentMtsn > 0) {
            let params: MemoRequestDTO = {
                "rStatus":      'A',
                "mtsn":         this.domain.currentSelectedIM.commentMtsn,
                "moduleType":   'TCM',
                "businessUnit": this.userData.businessUnit
            };
            this.inventoryMasterService.getMemo(params)
                .subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.changeStatusComment = data.memoHtml;
                    }
                });
        } else {
            this.domain.changeStatusComment = '';
        }
    }

    activate() {
        super.activate();
    }

    prevRecord() {
        if (this.domain.currentInventoryMasterListGridResults && this.domain.currentInventoryMasterListGridResults.length > 1 && this.domain.currentIMIndex > 0) {
            this.domain.currentIMIndex--;
            this.setRecord(this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentInventoryMasterListGridResults && this.domain.currentInventoryMasterListGridResults.length > 1 && this.domain.currentIMIndex < this.domain.currentInventoryMasterListGridResults.length - 1) {
            this.domain.currentIMIndex++;
            this.setRecord(this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentInventoryMasterListGridResults && this.domain.currentInventoryMasterListGridResults.length > 1) {
            this.domain.currentIMIndex = 0;
            this.setRecord(this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentInventoryMasterListGridResults && this.domain.currentInventoryMasterListGridResults.length > 1) {
            this.domain.currentIMIndex = this.domain.currentInventoryMasterListGridResults.length - 1;
            this.setRecord(this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedIM = record;
        this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
    }

    allowFirst() {
        return !this.domain.recordEdited && this.domain.currentIMIndex != 0 && this.domain.currentInventoryMasterListGridResults.length;
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.currentIMIndex != 0 && this.domain.currentInventoryMasterListGridResults.length;
    }

    allowNext() {
        return !this.domain.recordEdited && this.domain.currentIMIndex != this.domain.currentInventoryMasterListGridResults.length - 1 && this.domain.currentInventoryMasterListGridResults.length;
    }

    allowLast() {
        return !this.domain.recordEdited && this.domain.currentIMIndex != this.domain.currentInventoryMasterListGridResults.length - 1 && this.domain.currentInventoryMasterListGridResults.length;
    }

    allowRequalification() {
        return this.domain.pwAdmin.allowInventoryRequalification === 'T' && this.domain.currentSelectedIM.requalificationLimit > 0 && this.domain.currentSelectedIM.requalificationPerformed < this.domain.currentSelectedIM.requalificationLimit;
    }

    canSave() {
        return !this.domain.isScreenReadOnly && this.domain.recordEdited;
    }

    canCancel() {
        return !this.domain.isScreenReadOnly && this.domain.recordEdited;
    }

    disableSaveOrCancel() {
        return !this.domain.recordEdited || this.domain.isScreenReadOnly;
    }

    canCreate() {
        return !this.domain.isScreenReadOnly && !this.domain.recordEdited;
    }

    canDelete() {
        return !this.domain.isScreenReadOnly && !this.domain.recordEdited;
    }

    disableCopyRecordBtn() {
        return this.tipSharedService.stateInfoService.getCurrentState() != "app.inventorymaster.inventory" || this.domain.recordEdited || this.domain.isScreenReadOnly || !this.domain.currentSelectedIM || !this.domain.currentSelectedIM.tcmInventoryPk || this.domain.pwAdmin.limitChangeInventoryStatusOnly  === 'T';
    }
    saveChanges() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettingsComponent).then(() => {
            this.domain.dispatchEvent('SAVE_CHANGES');
        });
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarSettingsComponent).then(() => {
            this.clearFlags();
            this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
        });
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.copyRecordWIP = false;
        this.domain.newRecord = false;
    }

    canEdit() {
        return !(this.domain.isScreenReadOnly || this.domain.pwAdmin.limitChangeInventoryStatusOnly === 'T');
    }

    createIm() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
        this.tipSharedService.uiRouter.stateService.go('app.inventorymaster.inventory');
        if (this.qrImage) {
            this.qrImage.src = "";
        }
    }

    openRequalificationPrompt() {
        this.domain.requalificationAttachmentGrp = 0;
        this.requalificationAttachSettings.attachmentGrp = 0;
        this.requalificationCommentText = '';
        this.domain.requalifiedBy = this.userData.loginId;
        showModal('#requalification');
    }

    getRequalificationMemoText(commentMtsn: number) {
        this.memoEdited = false;
        if (commentMtsn && commentMtsn > 0) {
            let params = {
                "rStatus":      'A',
                "mtsn":         commentMtsn,
                "moduleType":   'TCM',
                "businessUnit": this.userData.businessUnit
            };
            this.inventoryMasterService.getMemo(params)
                .subscribe(data => {
                    if (data.message) {
                        this.scope.$emit('SET_WARNING_MESS', data.message);
                        showModal('#warningMess');
                    } else {
                        this.domain.requalificationCommentText = data.memoHtml;
                    }
                });
        } else {
            this.domain.requalificationCommentText = '';
        }
    }

    openLoginIdFindForm() {
        this.loginIdFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
        // showModal('#loginIdQuery');
        // openLoginIdFindForm(this);
        // angular.element('#loginIdQuery').on('hide.bs.modal', () => {
        //     angular.element('#loginIdQuery').on('hide.bs.modal', () => {
        //     });
        // });
    }

    loginIdFindFormGridClickOK(selectedRowsData: LoginIdFindFormEvent) {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.domain.requalifiedBy = selectedRowsData[0].loginId;
        }
    }

    cancelRequalification () {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.requalificationAttachComponent ]);
    }

    saveRequalification(checkCured: boolean = true, updateCured: boolean = false) {
        TipAttachmentBarComponent.saveAttachmentBars([ this.requalificationAttachComponent ]).then(() => {
            const params = {
                "requalificationRecord": {
                    "tcmInventoryPk":                 this.domain.currentSelectedIM.tcmInventoryPk,
                    "requalifiedBy":                  this.domain.requalifiedBy,
                    "dateOfRequalification":          this.domain.dateOfRequalification ? dateToFrmtDate(this.domain.dateOfRequalification) : "",
                    "authorizingDocument":            this.domain.authorizingDocument,
                    "currentShelfLifeExpirationDate": this.domain.currentSelectedIM.shelfLifeExpirationDate,
                    "currrentRemainingRoomMinutes":   this.domain.currentSelectedIM.remaininingRoomMinutes,
                    "newShelfLifeExpirationDate":     this.domain.newShelfLifeExpirationDate,
                    "newShelfLifeWipExpirationDate":  this.domain.newShelfLifeWipExpirationDate,
                    "newRemainingRoomMinutes":        this.domain.newRemainingRoomMinutes,
                    "newLifeLimitExpDate":            this.domain.newLifeLimitExpDate,
                    "currentLifeLimitExpDate":        this.domain.currentSelectedIM.lifeLimitExpDate,
                    "commentsMtsn":                   0,
                    "rStatus":                        'A',
                    "businessUnit":                   this.userData.businessUnit,
                    "attachmentGrp":                  this.domain.requalificationAttachmentGrp
                },
                "newShelfLifeWipExpirationDate": dateToFrmtDateDetailedWithoutAmPm(this.domain.newShelfLifeWipExpirationDate),
                "commentText":                   this.requalificationCommentText,
                "commentUpdated":                true,
                "businessUnit":                  this.userData.businessUnit,
                "rStatus":                       'A',
                "checkCured":                    checkCured
            };

            this.formatRequalificationRecord(params.requalificationRecord);

            this.validateRequalificationData(params.requalificationRecord)
                .then(validationData => {
                    if (validationData.data === true) {
                        this.inventoryMasterService.requalifyInventory(params)
                            .subscribe(data => {
                                if (data.message === 'INVALID_LOGIN_ID') {
                                    let warningMessage = this.vari[0].ENTER_VALID_LOGIN_ID;
                                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    document.getElementById('#requalifiedByInput').focus();
                                } else if (data.message === 'ALLOCATED_MATERIAL_NOT_CURED_YES_NO') {
                                    this.warningMessageYesNoCancel = this.vari[0][data.message];
                                    showModal("#warningMessYesNoCancel");
                                } else {
                                    hideModal('#requalification');
                                    const newRequalificationPerformed = this.domain.currentSelectedIM.requalificationPerformed + 1;
                                    this.updateCurrentImAfterRequalification('requalificationPerformed', newRequalificationPerformed);
                                    this.updateCurrentImAfterRequalification('shelfLifeExpirationDate', this.domain.newShelfLifeExpirationDate);
                                    this.updateCurrentImAfterRequalification('shelfLifeWipExpirationDate', this.domain.newShelfLifeWipExpirationDate);
                                    this.updateCurrentImAfterRequalification('remainingRoomMinutes', this.domain.newRemainingRoomMinutes);
                                    this.updateCurrentImAfterRequalification('lifeLimitExpDate', this.domain.newLifeLimitExpDate);
                                    this.updateCurrentImAfterRequalification('dateRevised', new Date());
                                    this.updateCurrentImAfterRequalification('revision', this.domain.currentSelectedIM.revision + 1);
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
        let index = this.domain.inventoryMasterListGridData.indexOf(this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex]);
        this.domain.currentSelectedIM[key] = value;
        if (index != -1) {
            this.domain.inventoryMasterListGridData[index][key] = value;
        }
        this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex][key] = value;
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
            this.tipSharedService.dataService.getCurrentDBTime().then(result => result.data).then(timeData => {
                let date = frmtDateToDateWithoutTime(timeData.currentDate);
                if (!record.requalifiedBy) {
                    let warningMessage = this.vari[0].ENTER_VALID_LOGIN_ID;
                    resolve({ "data": false, warningMessage, "focusElement": '#requalifiedByInput' });
                } else if (!record.newShelfLifeExpirationDate) {
                    let warningMessage = this.vari[0].INVALID_NEW_SHELF_LIFE_EXPIRATION_DATE;
                    resolve({ "data": false, warningMessage, "focusElement": '#newShelfLife' });
                } else if (!record.newShelfLifeWipExpirationDate && record.currentShelfLifeWipExpirationDate) {
                    let warningMessage = this.vari[0].INVALID_NEW_SHELF_LIFE_WIP_EXPIRATION_DATE;
                    resolve({ "data": false, warningMessage, "focusElement": '#newShelfLifeWip' });
                } else if (!record.newRemainingRoomMinutes) {
                    let warningMessage = this.vari[0].INVALID_NEW_REMAINING_ROOM_MINUTES;
                    resolve({ "data": false, warningMessage, "focusElement": '#newRoomMinutes' });
                } else if (!record.dateOfRequalification) {
                    let warningMessage = this.vari[0].PLEASE_ENTER_A_DATE_OF_REQUALIFICATION_VALUE;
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

    deleteOrReactivateSelectedRecord(skipReceiverValidation?) {
        let params: TCMInventoryDeleteOrReactivateRequestDTO = {
            "tcmInventoryPk":         this.domain.currentSelectedIM.tcmInventoryPk,
            "businessUnit":           this.userData.businessUnit,
            "risn":                   this.domain.currentSelectedIM.risn,
            "inventoryItemNumber":    this.domain.currentSelectedIM.inventoryItemNumber,
            "skipReceiverValidation": skipReceiverValidation,
            "rStatus":                this.domain.currentSelectedIM.rStatus,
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
            warningMessage = warningMessage.replace("%1%", this.domain.currentSelectedIM.receiverNumber);
        }
        return warningMessage;
    }

    removeFromGrid() {
        this.domain.currentInventoryMasterListGridResults.splice(this.domain.currentIMIndex, 1);
        this.domain.inventoryMasterListGridData = this.domain.inventoryMasterListGridData.filter(item => !lodash.isEqual(item, this.domain.currentSelectedIM));
        if (this.domain.currentInventoryMasterListGridResults.length == 0) {
            this.domain.currentIMIndex = 0;
            this.domain.currentSelectedIM = {};
        } else if (this.domain.currentIMIndex == this.domain.currentInventoryMasterListGridResults.length) {
            this.domain.currentIMIndex--;
            this.setRecord(this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex]);
        } else {
            this.setRecord(this.domain.currentInventoryMasterListGridResults[this.domain.currentIMIndex]);
        }
        this.domain.createMapSource();
        this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
    }

    // Copy Record Code
    copyRecordBtnClicked() {
        this.domain.clearCopyModalData();
        this.domain.copyPRNtoNewRecord = true;
        this.associatedRecordValue = this.domain.currentSelectedIM.receiverNumber
            ? this.domain.currentSelectedIM.receiverNumber
            : this.domain.currentSelectedIM.workOrder;

        this.getAssociatedrecordNumbers().then(result => {
            this.domain.associatedContainerQty = result.associatedContainerQty;
            this.domain.associatedRecordQty = result.associatedRecordQty;
            this.updateCopyModalCalculation(0, 0); // updates grandTotal value in copy modal
            showModal('#copyRecordModal');
        });
    }

    getAssociatedrecordNumbers() {
        let result = {
            "associatedContainerQty": 0,
            "associatedRecordQty":    0
        };
        if (this.domain.currentSelectedIM.receiverNumber) {
            if (this.domain.currentSelectedIM.risn) {
                let params = {
                    "businessUnit": this.userData.businessUnit,
                    "risn":         this.domain.currentSelectedIM.risn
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
                                if (item.inventoryItemNumber == this.domain.currentSelectedIM.inventoryItemNumber) {
                                    this.domain.duplicateAssociatedContainerQty = this.domain.currentSelectedIM.initialContainerQty;
                                }
                            }
                        });
                    }
                    return result;
                });
            }
        } else if (this.domain.currentSelectedIM.workOrder) {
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
        //TODO: any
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
        crit.push(this.prepareConditionForQueryBuilderParams("817", "31", this.domain.currentSelectedIM.workOrder));

        let q = {
            "conditions": crit
        };

        params.conditions = JSON.stringify(q);

        return params;
    }

    prepareConditionForQueryBuilderParams(columnVal, operationVal, criteriaVal) {
        let tempCondition = {
            columnValue: columnVal,
            operationValue: operationVal,
            criteriaValue: [ criteriaVal ]
        };
        return tempCondition;
    }

    startCopyRecord() {
        let numberOfCopiesValidation = this.validateNumberOfCopies();
        if (numberOfCopiesValidation.validation) {
            hideModal('#copyRecordModal');
            this.domain.copyRecordWIP = true;
            let dataGrid = this.copyRecordGeneratorGridComponent.getGridInstance();
            // let dataGrid = getGridInstance(this.copyRecordGeneratorGridContainer);
            dataGrid.saveEditData().then((e) => {
                this.createIm();
            });
        } else {
            hideModal('#copyRecordModal');
            this.tipSharedService.messageDialogBoxService.show(numberOfCopiesValidation.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                showModal('#copyRecordModal');
                let rowIndex = numberOfCopiesValidation.duplicateIndex;
                if (rowIndex >= 0) {
                    let dataGrid = this.copyRecordGeneratorGridComponent.getGridInstance();
                    // let dataGrid = getGridInstance(this.copyRecordGeneratorGridContainer);
                    let cellElement = dataGrid.getCellElement(rowIndex, 'container');
                    dataGrid.focus(cellElement);
                    dataGrid.editCell(rowIndex, 'container'); //TODO: Jacob
                    dataGrid.selectRowsByIndexes([ rowIndex ]);
                }
            });
        }
    }

    validateNumberOfCopies() {
        let minNumber = 1, maxNumber = 999;
        let validateResult = {
            "validation":     true,
            "warningMessage": "",
            "duplicateIndex": -1
        };

        if (Number.isInteger(this.domain.numberOfCopies)) {
            if (!(minNumber <= this.domain.numberOfCopies && this.domain.numberOfCopies <= maxNumber)) {
                validateResult.validation = false;
                validateResult.warningMessage = this.getVariMessage("INVALID_NUMERIC_RANGE_MIN_MAX").replace('%1%', minNumber.toString())
                    .replace('%2%', maxNumber.toString());
            } else {
                if (!isNullOrEmpty(this.associatedRecordValue)
                    && this.domain.grandTotal >  this.domain.associatedRecordQty) {
                    validateResult.validation = false;
                    validateResult.warningMessage = this.getVariMessage("TOTAL_CONTAINER_QTY_GREATER_THAN_ASSOCIATED_QTY")
                        .replace('%1%', this.domain.grandTotal.toString()).replace('%2%', this.domain.associatedRecordQty.toString());
                } else {
                    let containerList = this.domain.copyRecordGenerateList.map(item => item.container);
                    let duplicateIndex = -1;
                    let containerListSize = containerList.length;

                    for (let index1 = 0; index1 < containerListSize; index1++) {
                        if (containerList[index1] == this.domain.currentSelectedIM.container) {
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

    updateQRImage(record) {
        let QRString = this.buildQRStringFromRecord(record);
        QRCode.toDataURL(QRString, this.qrOpts)
            .then(url => {
                this.qrImage.src = url;
            })
            .catch(error => {
                this.qrImage.src = "";
            });
    }

    buildQRStringFromRecord(record) {
        let keys = [
            { "recordKey": "partNumber", "qrKey": "PN" },
            { "recordKey": "lotCode", "qrKey": "RR" },
            { "recordKey": "container", "qrKey": "SN" },
            { "recordKey": "inventoryItemNumber", "qrKey": "INV" },
            { "recordKey": "shelfLifeExpirationDate", "qrKey": "EXPIR" },
            { "recordKey": "remainingRoomMinutes", "qrKey": "R/T S/L" },
        ];
        let QRString = "";
        for (let i = 0; i < keys.length; i++) {
            let val = record[keys[i].recordKey];
            if (val || keys[i].recordKey == 'remainingRoomMinutes') {
                if (keys[i].recordKey != 'remainingRoomMinutes') {
                    if (keys[i].recordKey == "shelfLifeExpirationDate") {
                        val = dateToFrmtDateDetailedWithoutAmPm(val);
                    }
                    QRString += keys[i].qrKey + ":" + val + "; ";
                } else {
                    QRString += keys[i].qrKey + ":" + val + " Min ";
                }
            } else {
                val = "";
                QRString += keys[i].qrKey + ":" + val + "; ";
            }
        }
        return QRString;
    }

    getEditorConfigInvMasMemo() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'vm.domain.pwAdmin.limitChangeInventoryStatusOnly != "F"';
        // editorConfig.bindingOptions = {
        //     "value":    'vm.requalificationCommentText',
        //     "readOnly": 'vm.domain.pwAdmin.limitChangeInventoryStatusOnly != "F"',
        //     "disabled": 'false'
        // };
        // return editorConfig;
        setHtmlConfigToComponent(this.inventoryMasterMemoContainerComponent, editorConfig);
    }

    getEditorConfigChangeStatusMemo() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'vm.domain.isScreenReadOnly || vm.domain.pwAdmin.limitChangeInventoryStatusOnly === "T"';
        // editorConfig.bindingOptions = {
        //     "value":    'vm.domain.changeStatusComment',
        //     "readOnly": 'vm.domain.isScreenReadOnly || vm.domain.pwAdmin.limitChangeInventoryStatusOnly === "T"',
        //     "disabled": 'false'
        // };
        // return editorConfig;
        setHtmlConfigToComponent(this.changeStatusMemoContainerComponent, editorConfig);
    }

    generateContainerForCopyInventories() {
        this.checkAndGetNextContainerValue().then(container => {
            let nextAutoIncrementContainer = container;
            let createMethod = this.domain.containerCreateMethod;
            for (let noOfRecord = 1; noOfRecord <= this.domain.numberOfCopies; noOfRecord++) {
                let container = createMethod == "I" ? nextAutoIncrementContainer : this.domain.currentSelectedIM.container;
                let nextRecord = {
                    "recordNumber":        noOfRecord,
                    "initialContainerQty": this.domain.currentSelectedIM.initialContainerQty,
                    "container":           container
                };
                this.domain.copyRecordGenerateList.push(nextRecord);
                this.updateCopyModalCalculation(0, nextRecord.initialContainerQty);
                if (createMethod == "I") {
                    nextAutoIncrementContainer = this.calculateNextContainerVal(nextAutoIncrementContainer);
                }
            }
            let dataGrid = this.copyRecordGeneratorGridComponent.getGridInstance();
            dataGrid.repaint();
        });
        this.domain.disableCopyModalGenerateBtn = true;
    }

    checkAndGetNextContainerValue() {
        if (this.domain.containerCreateMethod == "I") {
            return this.getNextContainerVal(this.domain.currentSelectedIM.lotCode, this.domain.currentSelectedIM.partNumber);
        } else {
            return new Promise((resolve, reject) => {
                resolve(()=>{
                    return "";
                });
            });
        }
    }

    getNextContainerVal(lotCode: string, partNumber: string) {
        let params: TCMInventoryFindFormQueryRequestDTO = {
            "lotCode":    lotCode,
            "partNumber": partNumber
        };
        return firstValueFrom(this.inventoryMasterService.getMaxContainerVal(params))
            .then(data => {
                let container = this.calculateNextContainerVal(data.maxContainerValue);
                return container;
            })
            .catch(() => {
                let container = '1';
                return container;
            });
    }

    calculateNextContainerVal(val) {
        let nextContainer = lodash.cloneDeep(val);
        nextContainer =  '' + (parseInt(nextContainer) + 1);
        return nextContainer;
    }

    getCopyRecordGeneratorGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.copyRecordGeneratorGridContainer);
        gridConfig.columns = this.inventoryMasterService.getCopyGeneratorGridListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled":                 false,
            "allowExportSelectedData": false
        };
        // gridConfig.columnChooser = {
        //     // "visible": false, TODO:
        //     "enabled": false
        // },
        gridConfig.allowColumnReordering = false;
        gridConfig.scrolling = {
            "mode": 'infinite'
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

        // let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
        //     superCustomizeColumns(columns);
        //     if (refreshColumnOnly) {
        //         return;
        //     }
        //     $.each(columns, function(index, col) {
        //         if (col.dataField === 'container') {
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.container,
        //                         "inputAttr": {
        //                             'style': "text-transform: uppercase"
        //                         },
        //                         "onValueChanged": (e) => {
        //                             options.setValue(e.value.toUpperCase());
        //                         }
        //                     });
        //             };
        //         }
        //     });
        // };

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes([ e.rowIndex ]);
        };

        return gridConfig;
    }

    updateCopyModalCalculation(previousValue: number, newValue: number) {
        this.domain.gridListTotal = this.convertToProperDecimalValueForQty(this.convertToProperDecimalValueForQty(this.domain.gridListTotal)
            + this.convertToProperDecimalValueForQty(newValue) - this.convertToProperDecimalValueForQty(previousValue));
        this.domain.grandTotal = this.convertToProperDecimalValueForQty(this.convertToProperDecimalValueForQty(this.domain.gridListTotal)
            + this.convertToProperDecimalValueForQty(this.domain.associatedContainerQty)
            + this.convertToProperDecimalValueForQty(this.domain.currentSelectedIM.initialContainerQty)
            - this.convertToProperDecimalValueForQty(this.domain.duplicateAssociatedContainerQty));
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
            element.showAuditTrail('TCM', this.domain.currentSelectedIM.tcmInventoryPk, this.userData.businessUnit)
        });
    }
}