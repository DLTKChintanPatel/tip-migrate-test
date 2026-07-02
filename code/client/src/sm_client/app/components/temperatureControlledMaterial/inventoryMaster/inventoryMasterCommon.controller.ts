'use strict';
import * as lodash from 'lodash';
import moment from 'moment';
import QRCode from 'qrcode';
import { Router } from '@angular/router';
import { Injector, signal } from '@angular/core';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { InventoryMasterService } from "./inventoryMaster.service";
import { InventoryMasterDomain, TCMInventoryRecordDTOExtenedType } from "./inventoryMaster.domain";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { GtLocationResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TCMInventoryFindFormQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryFindFormQueryRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm, dateToFrmtDateYyyyMmDd, frmtDateToDate, frmtDateToDateWithoutTime } from 'src/sm_client/app/utils/dateUtils';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model';
import { isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';
import { TCMInventoryMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMInventoryMassUpdateRequestDTO.model';
import { TcmInventoryRequalification } from 'src/sm_client/app/common/dataservice/domain/tcmInventoryRequalification.model';
import { TcmInventoryMassUpdateRespObj } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryMassUpdateRespObj.model';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { getDefaultHtmlEditorConfig, removeFontOnPasteFromHtml, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { isValidNumber } from 'src/sm_client/app/utils/numberUtils';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';

type modifiedType = "poReleaseNum" | "dateOfInventory" | "shelfLifeExpirationDate" | "lifeLimitExpDate" | "storageLifeExpirationDate" | "dateOfReceiver" | "manufactureDate";

export type keyValueType = {
    displayValue: string,
    displayKey: string
}

export interface TcmInventoryRecordType extends Omit<TCMInventoryRecordDTOExtenedType, modifiedType> {
    poReleaseNum?: string | number;
    dateOfInventory?: string | Date;
    shelfLifeWarningHours?: number;
    shelfLifeExpirationDate?: string | Date;
    lifeLimitExpDate?: string | Date;
    contract?: string;
    priorityRating?: string;
    dateOfReceiver?: string | Date;
    storageLifeExpirationDate?: string | Date;
    manufactureDate?: string | Date;
};

export class InventoryMasterCommonController extends BaseComponentController {
    gtLocationList: GtLocationResponseDTO[];
    record = signal<TcmInventoryRecordType>({} as TcmInventoryRecordType);
    qrOpts: { margin: number; };
    qrImage: HTMLImageElement;

    constructor(public name: string, public inventoryMasterService: InventoryMasterService, public domain: InventoryMasterDomain, public tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
    }

    onAfterViewInit(): void {
        this.qrImage = $("#inventorymaster-qrcode")[0] as HTMLImageElement;
        this.qrImage.src = "";
        this.qrOpts = {
            "margin": 1,
        };
    }
   
    updateRecordField<K extends keyof TcmInventoryRecordType>(
        field: K,
        value: TcmInventoryRecordType[K]
    ): void {
        this.record.update(r => ({ ...r, [field]: value }));
    }
    
    loadRecord(data: TcmInventoryRecordType): void {
        this.domain.suppressDataChanged = true;
        this.record.set(data);
        setTimeout(() => { this.domain.suppressDataChanged = false; }, 0);
    }

    getRecordValue(): TcmInventoryRecordType {
        return this.record();
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarSettingsComponent).then(() => {
            this.clearFlags();
            this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
        });
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.copyRecordWIP.set(false);
        this.domain.newRecord.set(false);
    }

    loadGtLocationList() {
        if (!this.domain.gtLocationList || this.domain.gtLocationList.length == 0) {
            let params: GtLocationRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "rStatus": "A",
            };
            this.tipSharedService.angularDataService.listStockRoomLocation(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal('#warningMess');
                    } else {
                        this.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList.unshift({ location: "" });
                    }
                });
        }
    }

    getNextContainerVal(lotCode: string, partNumber: string) {
        let params: TCMInventoryFindFormQueryRequestDTO = {
            "lotCode": lotCode,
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
        nextContainer = '' + (parseInt(nextContainer) + 1);
        return nextContainer;
    }

    formateBeforeSaving(params) {
        if (!params.inventory.dateRevised) {
            params.inventory.dateRevised = dateToFrmtDateDetailed(new Date());
        }

        if (this.domain.recordEdited && !this.domain.newRecord()) {
            params.inventory.revision++;
            params.inventory.revisedBy = this.userData.loginId;
        }

        if (this.domain.newRecord()) {
            if (!params.inventory.dateOfInventory) {
                params.inventory.dateOfInventory = dateToFrmtDateDetailedWithoutAmPm(new Date());
            }
            if (!params.inventory.shelfLifeExpirationDate && this.record().shelfLife) {
                params.inventory.shelfLifeExpirationDate = dateToFrmtDate(new Date(moment().add(this.record().shelfLife, 'days').toString()));
            }
        }

        params.inventory.dateOfInventory = dateToFrmtDateDetailedWithoutAmPm(params.inventory.dateOfInventory);
        params.inventory.dateRevised = dateToFrmtDateDetailed(params.inventory.dateRevised);
        params.inventory.shelfLifeExpirationDate = dateToFrmtDate(params.inventory.shelfLifeExpirationDate);
        params.inventory.dateReceiverCompleted = dateToFrmtDateDetailed(params.inventory.dateReceiverCompleted);
        params.inventory.manufactureDate = dateToFrmtDate(params.inventory.manufactureDate);
        params.inventory.shelfLifeWipExpirationDate = dateToFrmtDateDetailedWithoutAmPm(params.inventory.shelfLifeWipExpirationDate);
        params.inventory.dateContainerOpened = dateToFrmtDateDetailed(params.inventory.dateContainerOpened);
        params.inventory.lifeLimitExpDate = dateToFrmtDate(params.inventory.lifeLimitExpDate);
    }

    createIm() {
        this.domain.recordEdited = true;
        this.domain.newRecord.set(true);
        this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
        this.navigate(['/app/inventorymaster/inventory']);
        if (this.qrImage) {
            this.qrImage.src = "";
        }
    }

    updateQRImage(record: TCMInventoryRecordDTOExtenedType) {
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
            { "recordKey": "remainingRoomMinutes", "qrKey": "R/T S/L" }];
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

    getShelfLifeCalcDateTypeOptions(): keyValueType[] {
        return [
            {
                "displayValue": this.getVariMessage('DATE_OF_INVENTORY'),
                "displayKey": 'I'
            },
            {
                "displayValue": this.getVariMessage('DATE_OF_MANUFACTURE'),
                "displayKey": 'M'
            },
            {
                "displayValue": this.getVariMessage('DATE_OF_RECEIPT'),
                "displayKey": 'R'
            },
            {
                "displayValue": this.getVariMessage('DATE_SHIPPED'),
                "displayKey": 'S'
            }
        ];
    }

    massUpdateOpen() {
        this.domain.massUpdateType = 'update';
        this.domain.isLauchedFromHeader = false;
        this.domain.dateOfRequalification.set(null);
        this.massUpdateRequalificationOpen();
    }

    //Moved from List for mass update
    massUpdateRequalificationOpen() {
        this.resetMassUpdateData();
        if (!this.domain.inventoryMasterMassListGridHelper) {
            this.domain.inventoryMasterMassListGridHelper = new GridHelper(
                this.tipSharedService.angularDataService,
                this.domain.inventoryMasterMassListGridContainer,
                this.domain.inventoryMasterMassListGenericName,
                this.domain.inventoryMasterMassListGridComponent.getGridInstance()
            );
        }
        let dataGrid = this.domain.inventoryMasterListGridComponent.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        this.domain.selectedRowsDataForMassUpdate = lodash.cloneDeep(rows);

        if (this.domain.selectedRowsDataForMassUpdate && this.domain.selectedRowsDataForMassUpdate.length > 0) {
            this.domain.shelfLifeCalcDateType = this.domain.selectedRowsDataForMassUpdate[0].shelfLifeCalcDateType;
            this.domain.dateOfInvManRecShi = frmtDateToDate(this.domain.selectedRowsDataForMassUpdate[0].manufactureDate);
        }

        if (this.validateAllStatusTypeEqual(this.domain.selectedRowsDataForMassUpdate)) {
            let outStatus = this.domain.selectedRowsDataForMassUpdate.filter(row => row.statusType == "OUT");
            if (outStatus.length > 0) {
                this.domain.inventoryStatusListForChangeStatus.set(this.domain.outStatusListForChangeStatus);
            } else {
                this.domain.inventoryStatusListForChangeStatus.set(this.domain.statusListForChangeStatus());
            }
            if (this.domain.selectedRowsDataForMassUpdate && this.domain.selectedRowsDataForMassUpdate.length > 0) {
                this.processSelectedListForRequalification();
                this.domain.inventoryMasterMassListGridConfig = this.getInventoryMasterMassUpdateListGridConfig(this);
                showModal("#massUpdateRequalificationModal");
            } else {
                this.tipSharedService.messageDialogBoxService.show(this.lang()?.MULTIPLE_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("MIXED_STATUS_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validateAllStatusTypeEqual(selectedRowsDataForMassUpdate: TCMInventoryRecordDTOExtenedType[]) {
        for (let element = 0; element < selectedRowsDataForMassUpdate.length; element++) {
            if (!(selectedRowsDataForMassUpdate[element].statusType === selectedRowsDataForMassUpdate[0].statusType)) {
                return false;
            }
        }
        return true;
    }

    processSelectedListForRequalification() {
        this.domain.selectedRowsDataForMassUpdate.forEach((element) => {
            element.reqLimitByPerformed = this.calculateLimitByPerformedRequalification(element);
            element.disableRow = this.disableRowForMassUpdate(element);
            this.domain.showWarningMsgForRequalification = (this.domain.showWarningMsgForRequalification || element.disableRow);
        });
        this.domain.enabledSelectedRowsForMassReqalification = this.domain.selectedRowsDataForMassUpdate.filter(row => !row.disableRow );
    }

    calculateLimitByPerformedRequalification(element: TCMInventoryRecordDTOExtenedType): string {
        let limitByPerform = '';
        if (!isNullOrEmptyZeroAsNotNull(element.requalificationLimit)) {
            limitByPerform = limitByPerform + element.requalificationLimit;
        }
        limitByPerform = limitByPerform + '/';
        if (!isNullOrEmptyZeroAsNotNull(element.requalificationPerformed)) {
            limitByPerform = limitByPerform + element.requalificationPerformed;
        }
        if (limitByPerform == '/' ) {
            limitByPerform = '';
        }
        return limitByPerform;
    }

    disableRowForMassUpdate(element: TCMInventoryRecordDTOExtenedType): boolean {
        if (isNullOrEmpty(element.requalificationLimit) || isNullOrEmpty(element.requalificationPerformed)) {
            return false;
        }
        return element.requalificationLimit <= element.requalificationPerformed;
    }

    getInventoryMasterMassUpdateListGridConfig(self) {
        //Load default config from Grid Component
        let inventoryMasterMassUpdateListGridConfig = GridComponent.getGridDefaultConfig(this.domain.inventoryMasterMassListGridContainer);
        inventoryMasterMassUpdateListGridConfig.columns = this.inventoryMasterService.getInventoryMasterMassGridColumns(this.lang());
        inventoryMasterMassUpdateListGridConfig.wordWrapEnabled = true;
        inventoryMasterMassUpdateListGridConfig.height = 400;
        inventoryMasterMassUpdateListGridConfig.scrolling = {
            "mode": 'infinite',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true

        };
        inventoryMasterMassUpdateListGridConfig.columnAutoWidth = true;
        inventoryMasterMassUpdateListGridConfig.onRowPrepared = ( e ) => {
            if ( e.rowType == 'data' && e.data.disableRow) {
                $(e.rowElement).css('background', '#ababab');
            }
        };

        if (this.domain.inventoryMasterMassListGridHelper) {
            inventoryMasterMassUpdateListGridConfig.stateStoring = this.domain.inventoryMasterMassListGridHelper.initGridStateStoring();
            inventoryMasterMassUpdateListGridConfig.toolbar = this.domain.inventoryMasterMassListGridHelper.getToolBarConfig(inventoryMasterMassUpdateListGridConfig.columns);
        }
        return inventoryMasterMassUpdateListGridConfig;
    }

    loadAttachmentSettings() {
        this.domain.attachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "TCM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.domain.attachmentSettings );
        this.domain.allAttachmentBarSettingsComponent = [this.domain.inventoryMassUpdateAttachementComponent];
    }

    getEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.domain.massCommentsEditorComponent, editorConfig);
    }

    triggerRoomMinIncDec() {
        this.domain.increaseRemRoomMins = !this.domain.increaseRemRoomMins;
        this.domain.decreaseRemRoomMins = !this.domain.decreaseRemRoomMins;
    }

    triggerHandlingLifeMinIncDec() {
        this.domain.increaseRemHandlingLifeMins =!this.domain.increaseRemHandlingLifeMins;
        this.domain.decreaseRemHandlingLifeMins =!this.domain.decreaseRemHandlingLifeMins;
    }

    resetMassUpdateData() {
        this.domain.selectedRowsDataForMassUpdate = [];
        this.domain.massAttachmentGrp = 0;
        this.domain.newInvnStatus = "";
        this.domain.massCommentsText = "";
        if (!this.domain.attachmentSettings) {
            this.loadAttachmentSettings();
        } else {
            this.domain.attachmentSettings.attachmentGrp = 0;
        }
        this.allowRequalification();
        this.domain.statusUpdateOnly = this.domain.pwAdmin().limitChangeInventoryStatusOnly == "T";
        this.domain.allowShelfLifeExpEdit = this.domain.pwAdmin().allowEntryShelflifeExpdate == 'T';
        this.domain.newShelfLifeExpirationDateMass = null;
        this.domain.newStorageLifeExpirationDate.set(null);
        this.domain.newShelfLifeWipExpirationDateMass = null;
        this.domain.allowShelfLifeWipExpEdit = this.domain.allowShelfLifeExpEdit;
        this.domain.newRemainingRoomMinutesMass = null;
        this.domain.newRemainingHandlingLifeMinutes = null;
        this.domain.remainingRoomMinutesUpdate = null;
        this.domain.remainingHandlingLifeMinutesUpdate = null;
        this.domain.allowEditRemainingRoomMinutes = this.domain.pwAdmin().allowEntryRemRoomMins == 'T';
        this.domain.showWarningMsgForRequalification = false;
        this.domain.increaseRemRoomMins = false;
        this.domain.decreaseRemRoomMins = true;
        this.domain.increaseRemHandlingLifeMins = false;
        this.domain.decreaseRemHandlingLifeMins = true;
        this.domain.preReleaseNumberUpdate = null;
        this.domain.clearPreReleaseNumber = "F";
        this.domain.shelfLifeCalcDateTypeOptions = this.getShelfLifeCalcDateTypeOptions();
        this.domain.shelfLifeCalcDateType = 'I';
        this.domain.dateOfInvManRecShi = null;
        this.domain.dateOfInvManRecShiUpdated = false;
        this.domain.newRemainingContainerQty = null;
        this.domain.remainingContainerQtyUpdate = null;
        this.domain.increaseRemContainerQty = false;
        this.domain.decreaseRemContainerQty = true;
        this.domain.massReasonForAdjustmentOfContainerQty = null;
        this.domain.newMechanicalLifeMinutes = null;
        this.domain.newHandlingLifeMinutes = null;
        this.domain.newAccumulatedTime = null;
        this.domain.newStagingLifeMinutes = null;
        this.domain.newLifeLimitExpDate.set(null);
    }

    handleMassUpdateShelfLifeCalcDateTypeChange() {
		if(this.domain.shelfLifeCalcDateType == 'I') {
			this.domain.dateOfInvManRecShi = frmtDateToDate(this.domain.selectedRowsDataForMassUpdate[0].dateOfInventory);
		} else if(this.domain.shelfLifeCalcDateType == 'R') {
			this.domain.dateOfInvManRecShi = frmtDateToDate(this.domain.selectedRowsDataForMassUpdate[0].dateOfReceiver);
		} else {
			this.domain.dateOfInvManRecShi = null;
		}
	}

    attachmentSaveEvent(massAttachmentGrp: number) {
        this.domain.massAttachmentGrp = massAttachmentGrp;
    }

    massUpdateClickOk() {
        if (this.isReasonForAdjustmentRequired() && isNullOrEmptyString(this.domain.massReasonForAdjustmentOfContainerQty)) {
            let warningMessage: string = this.getVariMessage("PLEASE_ENTER_REASON_FOR_ADJUSTMENT");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.domain.massCommentsEditorComponent.instance.focus();
            });
            return;
        }
        if (this.domain.massUpdateType === 'requalification' && isNullOrEmptyString(this.domain.dateOfRequalification())) {
            let warningMessage = this.lang()?.PLEASE_ENTER_A_DATE_OF_REQUALIFICATION_VALUE;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let warningMessage = this.prepareWarningMessageForMassUpdateOrReq();
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then ( response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params: TCMInventoryMassUpdateRequestDTO = {
                    "newInvnStatus":                 this.domain.newInvnStatus,
                    "massComments":                  this.domain.massCommentsText ? this.removeHeadAndBodyTagsFromHTML(this.domain.massCommentsText) : "",
                    "inverntoryPkList":              this.domain.massUpdateType == "update" ? this.domain.selectedRowsDataForMassUpdate.map(row=> row.tcmInventoryPk)
                                                        : this.domain.enabledSelectedRowsForMassReqalification.map(row=> row.tcmInventoryPk),
                    "businessUnit":                  this.userData.businessUnit,
                    "attachmentGroup":               this.domain.massAttachmentGrp,
                    "newShelfLifeExpirationDate":    dateToFrmtDate(this.domain.newShelfLifeExpirationDateMass),
                    "newStorageLifeExpirationDate":  dateToFrmtDate(this.domain.newStorageLifeExpirationDate()),
                    "newShelfLifeWipExpirationDate": dateToFrmtDateDetailedWithoutAmPm(this.domain.newShelfLifeWipExpirationDateMass),
                    "newRemainingRoomMinutes":       this.domain.newRemainingRoomMinutesMass,
                    "newRemainingHandlingLifeMinutes": this.domain.newRemainingHandlingLifeMinutes,
                    "remainingRoomMinutesUpdate":    this.getRemainingRoomMinutesUpdate(),
                    "remainingHandlingLifeMinutesUpdate": this.getRemainingHandlingLifeMinutesUpdate(),
                    "massUpdateType":                this.domain.massUpdateType,
                    "commentUpdated":                true,
                    "preReleaseNumber":              this.domain.preReleaseNumberUpdate,
                    "clearPreReleaseNumber":         this.domain.clearPreReleaseNumber,
                    "shelfLifeCalcDateType":         this.domain.shelfLifeCalcDateType,
                    "manufactureDate":               dateToFrmtDate(this.domain.dateOfInvManRecShi),
                    "newRemainingContainerQty":      this.domain.newRemainingContainerQty,
                    "remainingContainerQtyUpdate":   isNullOrEmptyZeroAsNotNull(this.domain.remainingContainerQtyUpdate) ?
                                                        null : (this.domain.increaseRemContainerQty ? 
                                                        Number(this.domain.remainingContainerQtyUpdate) : (-1 * Number(this.domain.remainingContainerQtyUpdate))),
                    "massReasonForAdjustmentOfContainerQty": this.domain.massReasonForAdjustmentOfContainerQty,
                    "manufactureDateToCalculateShelfExpDate": dateToFrmtDate(this.domain.manufactureDateToCalculateShelfExpDate),
                    "newMechanicalLifeMinutes": this.domain.newMechanicalLifeMinutes,
                    "newHandlingLifeMinutes": this.domain.newHandlingLifeMinutes,
                    "newAccumulatedTime": this.domain.newAccumulatedTime,
                    "newStagingLifeMinutes": this.domain.newStagingLifeMinutes,
                    "newLifeLimitExpDate": dateToFrmtDate(this.domain.newLifeLimitExpDate())
                };

                if (this.domain.massUpdateType == "requalification") {
                    params.enhancedRequalificationFields = this.mapEnhancedRequalificationFields();
                }

                this.inventoryMasterService.massUpdateInventoryList(params).subscribe(data =>{
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateDmWhereUsedListMass(data.updatedInfo);
                        this.updateGridData(data.updatedInfo);
                        hideModal("#massUpdateRequalificationModal");
                        this.resetMassUpdateData();
                        this.tipSharedService
                            .messageDialogBoxService
                            .show(this.getVariMessage(this.domain.massUpdateType == "update" ? 
                                "MASS_UPDATE_HAS_BEEN_PERFORMED_SUCCESSFULLY" : "MASS_REQUALIFICATION_HAS_BEEN_PERFORMED_SUCCESSFULLY"), 
                                this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
                    }
                });
            }
        });
    }

    onKeyPress(e: KeyboardEvent) {
        return parseInt(e.key) >= 0 && parseInt(e.key) <= 9;
    }

    confirmShelfLifeExpirationRecalculation(): void {
        this.tipSharedService.messageDialogBoxService.show("SHELF_LIFE_RECALCULATION_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then ( response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.updateExpirationDatesForMassUpdateModal();
            }
        });
    }

    isReasonForAdjustmentRequired(): boolean {
		return !isNullOrEmptyZeroAsNotNull(this.domain.newRemainingContainerQty) || !isNullOrEmptyZeroAsNotNull(this.domain.remainingContainerQtyUpdate);
	}

    triggerContainerQtyIncDec() {
        this.domain.increaseRemContainerQty = !this.domain.increaseRemContainerQty;
        this.domain.decreaseRemContainerQty = !this.domain.decreaseRemContainerQty;
    }

    allowRequalification() {
        this.domain.requalificationEnabled = this.domain.pwAdmin().limitChangeInventoryStatusOnly != "T" &&
                    this.domain.pwAdmin().allowInventoryRequalification == "T";
    }

    prepareWarningMessageForMassUpdateOrReq() {
        let warningMessage = this.domain.massUpdateType == "update" ? "MASS_UPDATE_SAVE_WARNING" : "MASS_REQUALIFICATION_SAVE_WARNING";
        let replaceString = (this.domain.massUpdateType == "update" ? this.domain.selectedRowsDataForMassUpdate.length
            : this.domain.enabledSelectedRowsForMassReqalification.length) as unknown as string;
        warningMessage = this.getVariMessage(warningMessage);
        warningMessage = warningMessage.replace("%1%", replaceString);
        return warningMessage;
    }

    updateExpirationDatesForMassUpdateModal(): void {
        this.domain.newShelfLifeWipExpirationDateMass = null;
        this.domain.dateOfInvManRecShiUpdated = true;
		this.domain.manufactureDateToCalculateShelfExpDate = dateToFrmtDateYyyyMmDd(this.domain.dateOfInvManRecShi);

        this.domain.selectedRowsDataForMassUpdate.forEach((row, index) => {
            row.manufactureDate = dateToFrmtDateYyyyMmDd(this.domain.dateOfInvManRecShi);
            row.shelfLifeCalcDateType = this.domain.shelfLifeCalcDateType;

            if (row.shelfLife != null && row.shelfLife != undefined) {
                    let d = new Date(this.domain.dateOfInvManRecShi);
                    d.setDate((d.getDate() + row.shelfLife));
                    row.shelfLifeExpirationDate = dateToFrmtDateYyyyMmDd(d);
                    if (index === 0) {
                        this.domain.newShelfLifeExpirationDateMass = frmtDateToDate(row.shelfLifeExpirationDate);
                    }
            } else {
                row.lifeLimitExpDate = null;
            }

            if (row.lifeLimitDays != null && row.lifeLimitDays != undefined) {
                    let d = new Date(dateToFrmtDate(this.domain.dateOfInvManRecShi));
                    d.setDate((d.getDate() + row.lifeLimitDays));
                    row.lifeLimitExpDate = dateToFrmtDateYyyyMmDd(d);
            } else {
                row.lifeLimitExpDate = null;
            }
        });
    }

    updateDmWhereUsedListMass(updatedInfo: TcmInventoryMassUpdateRespObj[]): void {
        if (lodash.size(updatedInfo)) {
            this.domain.inventoryMassUpdateAttachementComponent.settings().prevAttachGrp = this.domain.inventoryMassUpdateAttachementComponent.settings().attachmentGrp;
            this.domain.inventoryMassUpdateAttachementComponent.settings().dmWhereUsedDTOList = [];
            for (let savedRow of updatedInfo) {
                let prevRow = this.domain.inventoryMasterListGridData().find(row => row.tcmInventoryPk == savedRow.tcmInventoryPk);
                if (prevRow && savedRow.attachmentGrp != prevRow.attachmentGrp) {
                    this.domain.inventoryMassUpdateAttachementComponent.settings().dmWhereUsedDTOList.push({
                        attachmentGrp: savedRow.attachmentGrp ?? 0,
                        prevAttachGrp: prevRow.attachmentGrp ?? 0,
                        moduleType:    this.domain.inventoryMassUpdateAttachementComponent.settings().moduleType,
                        businessUnit:  this.domain.inventoryMassUpdateAttachementComponent.settings().businessUnit,
                        seqSuppNum:    prevRow.inventoryItemNumber,
                        partAssetNum:  prevRow.partNumber,
                        attachBarName: "Requal/Mass Update Comments"
                    });
                }
            }
            TipAttachmentBarComponent.updateDmWhereUsedList([this.domain.inventoryMassUpdateAttachementComponent]);
        }
    }

    updateGridData(updatedInfo: TcmInventoryMassUpdateRespObj[]) {
        if (this.domain.currentInventoryMasterListGridResults() && updatedInfo) {
            updatedInfo.forEach((element) => {
                let index = this.domain.currentInventoryMasterListGridResults().findIndex(item => item.tcmInventoryPk == element.tcmInventoryPk);
                if (index != -1) {
                    this.assignUpdatedGridData(this.domain.currentInventoryMasterListGridResults()[index], element)
                }

                index = this.domain.inventoryMasterListGridData().findIndex(item => item.tcmInventoryPk == element.tcmInventoryPk);
                if (index != -1) {
                    this.assignUpdatedGridData(this.domain.inventoryMasterListGridData()[index], element);
                    if (this.domain.currentSelectedIM().tcmInventoryPk == this.domain.inventoryMasterListGridData()[index].tcmInventoryPk) {
                        this.domain.currentSelectedIM.set(this.domain.inventoryMasterListGridData()[index]);
                    }
                }
            });
        }
    }

    assignUpdatedGridData(obj: TCMInventoryRecordDTOExtenedType, element: TcmInventoryMassUpdateRespObj) {
        obj.inventoryStatus = element.inventoryStatus;
        obj.commentMtsn = element.commentMtsn;
        obj.attachmentGrp = element.attachmentGrp;
        obj.dateRevised = element.dateRevised;
        obj.revisedBy = element.revisedBy;
        obj.revision = element.revision;
        obj.shelfLifeExpirationDate = element.shelfLifeExpirationDate;
        obj.storageLifeExpirationDate = element.storageLifeExpirationDate;
        obj.shelfLifeWipExpirationDate = element.shelfLifeWipExpirationDate;
        obj.remainingRoomMinutes = element.remainingRoomMinutes;
        obj.remainingHandlingLifeMinutes = element.remainingHandlingLifeMinutes;
        obj.requalificationPerformed = element.requalificationPerformed;
        obj.preReleaseNumber = element.preReleaseNumber;
        obj.remainingContainerQty = element.remainingContainerQty;
        obj.manufactureDate = dateToFrmtDateYyyyMmDd(element.dateOfInvManRecShi);
        obj.shelfLifeCalcDateType = element.shelfLifeCalcDateType;
        obj.lifeLimitExpDate = element.lifeLimitExpDate;
        obj.handlingLifeMinutes = element.handlingLifeMinutes;
        obj.roomLifeMinutes = element.mechanicalLifeMinutes;
        obj.stagingLifeMinutes = element.stagingLifeMinutes;
        obj.accumulatedTime = element.accumulatedTime;
    }

    confirmNewValuesRecalculation(): void {
        this.tipSharedService.messageDialogBoxService.show("RECALCULATE_NEW_VALUES_BASED_ON_UPDATED", this.enums.MESSAGE_DIALOG_BOX.YESNO).then ( response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.recalculateNewValues();
            }
        });
    }

    recalculateNewValues(): void {
        this.calculateNewRemainingMechanicalLifeMinutes();
        this.calculateNewRemainingHandlingLifeMinutes();
        this.calculateNewAccumulatedTime();
        this.calculateNewStagingLifeMinutes();
    }

    calculateNewRemainingMechanicalLifeMinutes(): void {
        if(isValidNumber(this.domain.newMechanicalLifeMinutes)) {
            let newRemainingRoomMinutes: number = this.domain.newMechanicalLifeMinutes;
            if (isValidNumber(this.domain.remainingRoomMinutesUpdate)) {
                let remainingRoomMinutesUpdate: number = this.getRemainingRoomMinutesUpdate();
                newRemainingRoomMinutes = remainingRoomMinutesUpdate + newRemainingRoomMinutes;
                newRemainingRoomMinutes = Math.max(newRemainingRoomMinutes, 0);
            }
            this.domain.newRemainingRoomMinutesMass = newRemainingRoomMinutes;
        }
    }

    calculateNewRemainingHandlingLifeMinutes(): void {
        if(isValidNumber(this.domain.newHandlingLifeMinutes)) {
            let newHandlingLifeMinutes: number = this.domain.newHandlingLifeMinutes;
            if (isValidNumber(this.domain.remainingHandlingLifeMinutesUpdate)) {
                let remainingRoomMinutesUpdate: number = this.getRemainingHandlingLifeMinutesUpdate();
                newHandlingLifeMinutes = remainingRoomMinutesUpdate + newHandlingLifeMinutes;
                newHandlingLifeMinutes = Math.max(newHandlingLifeMinutes, 0);
            }
            this.domain.newRemainingHandlingLifeMinutes = newHandlingLifeMinutes;
        }
    }

    calculateNewAccumulatedTime(): void {
        if(isValidNumber(this.domain.newMechanicalLifeMinutes) && isValidNumber(this.domain.newRemainingRoomMinutesMass)) { 
            this.domain.newAccumulatedTime = this.domain.newMechanicalLifeMinutes - this.domain.newRemainingRoomMinutesMass;
        }
    }

    calculateNewStagingLifeMinutes(): void {
        if(isValidNumber(this.domain.newHandlingLifeMinutes) && isValidNumber(this.domain.newMechanicalLifeMinutes)) {
            this.domain.newStagingLifeMinutes = this.domain.newMechanicalLifeMinutes - this.domain.newHandlingLifeMinutes;
        }
    }

    getRemainingRoomMinutesUpdate(): number {
        if (this.domain.remainingRoomMinutesUpdate) {
            return (this.domain.increaseRemRoomMins ? 1 : -1) * this.domain.remainingRoomMinutesUpdate;
        }
        return this.domain.remainingRoomMinutesUpdate;
    }

    getRemainingHandlingLifeMinutesUpdate(): number {
        if (this.domain.remainingHandlingLifeMinutesUpdate) {
            return (this.domain.increaseRemHandlingLifeMins ? 1 : -1) * this.domain.remainingHandlingLifeMinutesUpdate;
        }
        return this.domain.remainingHandlingLifeMinutesUpdate;
    }

    isLifeMinutesFieldsDisabled(): boolean {
        return !this.domain.allowEditRemainingRoomMinutes || !!this.domain.statusUpdateOnly;
    }

    mapEnhancedRequalificationFields(): TcmInventoryRequalification {
        return {
            requalificationMode: this.domain.massUpdateType,
            newMechanicalLifeMinutes: this.domain.newMechanicalLifeMinutes,
            newHandlingLifeMinutes: this.domain.newHandlingLifeMinutes,
            newAccumulatedTime: this.domain.newAccumulatedTime,
            newStagingLifeMinutes: this.domain.newStagingLifeMinutes,
            newRemainingMechanicalLifeMinutes: this.domain.newRemainingRoomMinutesMass,
            newRemainingHandlingLifeMinutes: this.domain.newRemainingHandlingLifeMinutes,
            newShelfLifeWipExpirationDate: dateToFrmtDateDetailedWithoutAmPm(this.domain.newShelfLifeWipExpirationDateMass),
            newStorageLifeExpirationDate: dateToFrmtDate(this.domain.newStorageLifeExpirationDate()),
            inventoryStatusUpdate: this.domain.newInvnStatus,
            preReleaseNumberUpdate: this.domain.preReleaseNumberUpdate,
            clearPreReleaseNumber: this.domain.clearPreReleaseNumber,
            launchedFromHeader: this.domain.isLauchedFromHeader ? "T" : "F",
            newRemainingContainerQty: this.domain.newRemainingContainerQty,
            containerQtyUpdateType: this.domain.increaseRemContainerQty ? "increase" : (this.domain.decreaseRemContainerQty ? "decrease" : null),
            containerQtyUpdateValue: this.domain.remainingContainerQtyUpdate,
            mechanicalLifeUpdateType: this.domain.increaseRemRoomMins ? "increase" : (this.domain.decreaseRemRoomMins ? "decrease" : null),
            mechanicalLifeUpdateValue: this.domain.remainingRoomMinutesUpdate,
            handlingLifeUpdateType: this.domain.increaseRemHandlingLifeMins ? "increase" : (this.domain.decreaseRemHandlingLifeMins ? "decrease" : null),
            handlingLifeUpdateValue: this.domain.remainingHandlingLifeMinutesUpdate,
            dateOfInvManRecShi: dateToFrmtDate(this.domain.dateOfInvManRecShi),
            shelfLifeCalcDateType: this.domain.shelfLifeCalcDateType,
            dateOfRequalification: this.domain.dateOfRequalification() ? dateToFrmtDate(this.domain.dateOfRequalification()) : null,
            authorizingDocument: this.domain.authorizingDocument(),
            newLifeLimitExpDate: dateToFrmtDate(this.domain.newLifeLimitExpDate()),
        };
    }

    canEdit() {
        return !(this.domain.isScreenReadOnly() || this.domain.pwAdmin().limitChangeInventoryStatusOnly === 'T');
    }
}