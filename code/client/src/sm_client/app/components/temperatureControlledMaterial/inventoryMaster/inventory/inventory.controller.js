// LINT_TAG 408B56CAEABF8350D06EC4DF7682C5DD883A7299270E5A51378741CC94DCD2D4
'use strict';
import InventoryMasterController from './../inventoryMaster.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openPoNumberFindForm } from "../../../common/poNumberFindForm/poNumberFindForm.controller";
import { showInfoDrilldown } from "../../../common/infoDrilldownForm/infoDrilldownForm.controller";
import { openWorkOrderFindForm } from "../../../common/workOrderFindForm/workOrderFindForm.controller";
import moment from 'moment';

class inventoryController extends InventoryMasterController {
    constructor(inventoryService, dataService, $state, inventoryMasterDomain, $stateParams, $q, $scope, $compile, $timeout, inventoryMasterService, messageDialogBoxService) {
        super('inventory', dataService, $state, $q, $scope, inventoryMasterDomain, inventoryMasterService, $stateParams, $compile, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.inventoryService = inventoryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.inventoryMasterService = inventoryMasterService;
        this.domain = inventoryMasterDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.memoEdited = false;
        this.memoText = '';
        const self = this;

        if (this.domain.newRecord) {
            self.record = {};
            self.record.containerOpened = 'F';
            self.memoText = '';
            self.memoEdited = false;
            self.record.poReleaseNum = 0;
            self.record.receivedBy = this.userData.loginId;
            self.record.inventoryStatus = this.domain.defaultForNewStatus;
            self.record.requalificationPerformed = 0;
            self.record.revision = 1;
            self.record.revisedBy = this.userData.loginId;
            self.record.dateRevised = null;
            // mslLevel default value is 1(From Database)
            self.record.mslLevel = '1';
            self.record.dateOfInventory = new Date();
        } else {
            self.record = angular.copy(this.domain.currentSelectedIM);
            self.formatForUi(self.record);
            self.getMemoText();

            self.updateQRImage(this.domain.currentSelectedIM);
        }

        $scope.$on('INVENTORY_MASTER_RECORD_CHANGED', (event) => {
            this.setAttachmentConfig();
            if (this.domain.newRecord) {
                self.record = {};
                self.record.containerOpened = 'F';
                self.memoText = '';
                self.memoEdited = false;
                self.record.poReleaseNum = 0;
                self.record.receivedBy = this.userData.loginId;
                self.record.requalificationPerformed = 0;
                self.record.revision = 1;
                self.record.revisedBy = this.userData.loginId;
                self.record.inventoryStatus = this.domain.defaultForNewStatus;
                self.inventoryMasterAttachSettings.attachmentGrp = 0;
                self.record.dateRevised = null;
                self.record.dateOfInventory = new Date();
            } else {
                self.record = angular.copy(this.domain.currentSelectedIM);
                self.formatForUi(self.record);
                self.getMemoText();
                if (self.inventoryMasterAttachSettings) {
                    self.inventoryMasterAttachSettings.attachmentGrp = self.record.attachmentGrp;
                }

                self.updateQRImage(this.domain.currentSelectedIM);
            }
        });

        $scope.$on('$stateChangeStart', function (event) {
            if (self.domain.recordEdited) {
                event.preventDefault();
                let warningMessage = self.vari[0].SAVE_DATA_WARNING;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        $scope.$on('SAVE_CHANGES', (event) => {
            self.saveData();
        });

        $scope.$on('COMMENT_UPDATED', function(event) {
            self.memoText = self.domain.changeStatusComment;
        });

        this.setAttachmentConfig();
    }

    disableField() {
        return !this.domain.newRecord || this.domain.pwAdmin.limitChangeInventoryStatusOnly === 'T' || this.domain.isScreenReadOnly;
    }

    showToolNumAsterisk() {
        return this.domain.imSetup.reqToolNum === 'T' && this.domain.imSetup.toolNumValidate === 'V';
    }

    allowShelfLifeExpirationDate() {
        return this.domain.pwAdmin.allowEntryShelflifeExpdate == 'T';
    }

    allowEditRemainingRoomMins() {
        return this.domain.pwAdmin.allowEntryRemRoomMins == 'T';
    }

    getMemoText() {
        this.memoEdited = false;
        if (this.record.commentMtsn && this.record.commentMtsn > 0) {
            let params = {
                "rStatus":      'A',
                "mtsn":         this.record.commentMtsn,
                "moduleType":   'TCM',
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getMemo(params)
                .then(data => {
                    if (data.data.message) {
                        this.scope.$emit('SET_WARNING_MESS', data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.timeout(()=>{
                            this.memoText = data.data.memoHtml;
                            $("#inventoryTabMemo").html(data.data.memoHtml);
                        });
                        this.prevMemoText = data.data.memoHtml;
                    }
                });
        } else {
            this.memoText = '';
            $("#inventoryTabMemo").html('');
        }
    }

    viewInfoDrilldown() {
        let caption = this.vari[0].LOGIN_ID;
        let type = this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO;
        let value = this.record.revisedBy;
        if (!this.isNullOrEmpty(value) && type != null) {
            let params = {
                "drilldownValue": value,
                "businessUnit":   this.record.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    getAdditionalPartData() {
        const self = this;
        self.dataChanged();
        const params = {
            "partNumber":   self.record.partNumber,
            "businessUnit": self.userData.businessUnit,
            "supplier":     self.record.supplier
        };
        this.dataService.getAdditionalPartData(params)
            .then(data => {
                self.record.partBuyer = data.data.partBuyer;
                self.record.partPlanner = data.data.partPlanner;
                self.record.partDesc = data.data.partDesc;
                self.record.supplierName = data.data.supplierName;
                self.record.shelfLife = data.data.shelfLife;
                self.record.msdsNumber = data.data.msdsNumber;
                self.record.roomLifeMinutes = data.data.roomLifeMinutes;
                self.record.requalificationLimit = data.data.requalificationLimit;
                self.record.shelfLifeWarningDays = data.data.shelfLifeWarningDays;
                // mslLevel default value is 1(From Database)
                self.record.mslLevel = data.data.mslLevel ? data.data.mslLevel : '1';
                self.record.shelfLifeDaysWip = data.data.shelfLifeDaysWip;
                if (self.record.shelfLifeWarningDays) {
                    self.record.shelfLifeWarningHours = self.record.shelfLifeWarningDays * 24;
                }
                if (self.record.shelfLife) {
                    self.record.shelfLifeExpirationDate = new Date();
                    self.record.shelfLifeExpirationDate.setDate(self.record.shelfLifeExpirationDate.getDate() + self.record.shelfLife);
                } else {
                    self.record.shelfLifeExpirationDate = "";
                }
                if (self.record.roomLifeMinutes) {
                    self.record.remainingRoomMinutes = self.record.roomLifeMinutes;
                } else {
                    self.record.remainingRoomMinutes = "";
                }
                this.record.roomLifeWarningMinutes = data.data.roomLifeWarningMinutes;
                this.record.coolerLifeMinutes = data.data.coolerLifeMinutes;
                this.record.coolerLifeWarningMinutes = data.data.coolerLifeWarningMinutes;
            });

        self.formatForUi(self.record);
    }

    dataChanged() {
        this.domain.recordEdited = true;
    }

    getNextContainerVal() {
        let params = {
            "lotCode": this.record.lotCode
        };
        this.dataService.getMaxContainerVal(params)
            .then(data => {
                this.record.container = '' + (parseInt(data.data.maxContainerValue) + 1);
            })
            .catch(() => {
                this.record.container = '1';
            });
    }

    setAttachmentConfig() {
        this.inventoryMasterAttachSettings = {
            'isViewOnly':          this.disableEditRecord(),
            'moduleType':          'TCM',
            'canInsertAttachment': true,
            'maxAttachmentSize':   1,
            'allowProprietary':    false,
            'canShowProprietary':  true,
            'businessUnit':        '',
            'attachmentGrp':       0,
            'viewingDoc':          false
        };
        this.inventoryMasterAttachSettings.attachmentGrp = this.record.attachmentGrp;
        this.setupAttachBars(this.inventoryMasterAttachSettings);
        $('#inventoryTabMemo').attr('contenteditable', !this.domain.isScreenReadOnly);
    }

    disableEditRecord() {
        return (this.domain.pwAdmin.limitChangeInventoryStatusOnly == 'T' || this.domain.isScreenReadOnly || !this.domain.currentSelectedIM || (!this.domain.currentSelectedIM.inventoryItemNumber && !this.domain.newRecord));
    }

    saveInventoryMasterAttachments(attachmentGrp) {
        this.record.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    memoEdit() {
        this.memoEdited = true;
        this.dataChanged();
    }

    saveData() {
        const self = this;

        let params = {
            "inventory": {
                "inventoryItemNumber": this.domain.newRecord ? this.record.lotCode + '/' + this.record.container : this.record.inventoryItemNumber,
                ...this.record,
                "rStatus":             this.domain.newRecord ? 'A' : this.record.rStatus,
            },
            "businessUnit":   this.userData.businessUnit,
            "commentUpdated": this.prevMemoText == this.memoText ? false : true,
            "commentText":    this.removeHeadAndBodyTagsFromHTML(this.memoText),
            "isNew":          this.domain.newRecord
        };

        self.formateBeforeSaving(params);

        self.validateBeforeSave(self.record)
            .then(validationData => {
                if (validationData.data === true) {
                    self.dataService.saveOrUpdateInventory(params).then(data => {
                        if (data.data.message === 'DUPLICATE_INVENTORY') {
                            let warningMessage = self.vari[0].DUPLICATE_INVENTORY_EXISTS;
                            self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                            angular.element('#containerInput').focus();
                        } else if (data.data.message !== 'DUPLICATE_INVENTORY' && data.data.message !== null) {
                            let warningMessage = self.vari[0][data.data.message] ? self.vari[0][data.data.message] : data.data.message;
                            self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                            angular.element('#containerInput').focus();
                        } else if (data.data.inventory) {
                            data.data.inventory = Object.assign(self.record, data.data.inventory);
                            self.domain.currentSelectedIM = data.data.inventory;
                            let index = self.domain.currentInventoryMasterListGridResults.findIndex(item => item.inventoryItemNumber == self.domain.currentSelectedIM.inventoryItemNumber);
                            if (self.domain.addCol.showLine.val) {
                                if (index != -1) {
                                    self.domain.currentInventoryMasterListGridResults[index] = self.domain.currentSelectedIM;
                                } else {
                                    self.domain.currentInventoryMasterListGridResults.push(self.domain.currentSelectedIM);
                                }

                                index = self.domain.inventoryMasterListGridData.findIndex(item => item.inventoryItemNumber == self.domain.currentSelectedIM.inventoryItemNumber);
                                if (index != -1) {
                                    self.domain.inventoryMasterListGridData[index] = self.domain.currentSelectedIM;
                                } else {
                                    self.domain.inventoryMasterListGridData.push(self.domain.currentSelectedIM);
                                }
                            }
                            self.clearFlags();
                            this.domain.allInventoryStatusList.forEach(row => {
                                if (row.title == self.domain.currentSelectedIM.inventoryStatus) {
                                    self.domain.currentSelectedIM.statusType = row.status;
                                }
                            });
                            self.record = angular.copy(self.domain.currentSelectedIM);
                            self.formatForUi(self.record);
                            self.updateQRImage(self.domain.currentSelectedIM);
                        }
                    });
                } else {
                    if (validationData.warningMessage) {
                        let warningMessage = validationData.warningMessage;
                        self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    angular.element(validationData.focusElement).focus();
                }
            });
    }

    showShelfWarningMessage() {
        const self = this;
        return moment(self.record.shelfLifeExpirationDate).isBefore(moment().add(self.record.shelfLifeWarningDays, 'd')) && self.record.shelfLifeWarningDays;
    }

    formatForUi(record) {
        const self = this;
        if (record.shelfLifeWarningDays) {
            record.shelfLifeWarningHours = record.shelfLifeWarningDays * 24;
        }

        if (typeof record.dateOfInventory === 'string') {
            record.dateOfInventory = new Date(record.dateOfInventory);
        }

        if (typeof record.dateRevised === 'string') {
            record.dateRevised = new Date(record.dateRevised);
        }

        if (typeof record.shelfLifeExpirationDate === 'string') {
            record.shelfLifeExpirationDate = new Date(record.shelfLifeExpirationDate);
        }

        if (typeof record.shelfLifeWipExpirationDate === 'string') {
            record.shelfLifeWipExpirationDate = new Date(record.shelfLifeWipExpirationDate);
        }

        if (typeof record.dateReceiverCompleted === 'string') {
            record.dateReceiverCompleted = new Date(record.dateReceiverCompleted);
        }

        if (typeof record.dateContainerOpened === 'string') {
            record.dateContainerOpened = new Date(record.dateContainerOpened);
        }

        self.domain.currentSelectedIM.shelfLifeExpirationDate = record.shelfLifeExpirationDate;
        self.domain.currentSelectedIM.shelfLifeWipExpirationDate = record.shelfLifeWipExpirationDate;
    }

    validateBeforeSave(inventory) {
        const self = this;
        return new Promise((resolve, reject) => {
            if (!inventory.lotCode) {
                let warningMessage = this.vari[0].ENTER_VALID_LOT_CODE;
                resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#lotCodeInput' });
            } else if (!inventory.container) {
                let warningMessage = this.vari[0].ENTER_VALID_CONTAINER;
                resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#containerInput' });
            } else if ((!inventory.workOrder || inventory.poNumber)  && (inventory.poLine == null || inventory.poReleaseNum == null)) {
                let warningMessage = this.vari[0].PO_VALIDATION_MESSAGE;
                resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#poNumberInput' });
            } else if (!inventory.toolNum) {
                if (self.domain.imSetup.reqToolNum === 'T') {
                    let warningMessage = this.vari[0].TOOL_NUM_REQUIRED;
                    resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#toolNumInput' });
                } else {
                    resolve({ "data": true });
                }
            } else if (!inventory.workOrder || inventory.poNumber) {
                const poValidationParam = {
                    "poLine":     inventory.poLine,
                    "releaseNum": inventory.poReleaseNum,
                    "poNumber":   inventory.poNumber
                };

                this.dataService.validatePoData(poValidationParam)
                    .then(data => {
                        if (data.data.validData === true) {
                            return self.dataService.toolNumLookUp({
                                "toolNum":      inventory.toolNum,
                                "businessUnit": self.userData.businessUnit
                            });
                        } else {
                            let warningMessage = this.vari[0].PO_VALIDATION_MESSAGE;
                            resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#poNumberInput' });
                        }
                    })
                    .then(data => {
                        if (data.data.valid === false) {
                            if (self.domain.imSetup.toolNumValidate === 'V') {
                                let warningMessage = this.vari[0].ENTER_A_VALID_STORAGE_LOCATION;
                                resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#toolNumInput' });
                            } else if (self.domain.imSetup.toolNumValidate === 'O') {
                                resolve({ "data": true });
                            } else {
                                let warningMessage = this.vari[0].TOOL_NUM_INVALID_DO_YOU_WANT_TO_CONTINUE;
                                return self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.YESNO)
                                    .then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                            resolve({ "data": true });
                                        } else {
                                            resolve({ "data": false, "focusElement": '#toolNumInput' });
                                        }
                                    });
                            }
                        } else {
                            resolve({ "data": true });
                        }
                    });
            } else {
                resolve({ "data": true });
            }
        });
    }

    openAssetNumberFindForm() {
        openAssetNumberFindForm(this, false);
        angular.element('#assetNumberQuery').modal('show');
        angular.element('#assetNumberQuery').on('hide.bs.modal', () => {
            angular.element('#assetNumberQuery').on('hide.bs.modal', () => {
            });
        });
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        const self = this;
        if (selectedRows && selectedRows[0].toolNum) {
            self.record.toolNum = selectedRows[0].toolNum;
        }
        angular.element('#assetNumberQuery').modal('hide');
    }

    openPoNumberFindForm() {
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this);
        angular.element('#poNumberQuery').on('hide.bs.modal', () => {
            angular.element('#poNumberQuery').on('hide.bs.modal', () => {
            });
        });
    }

    poNumberFindFormGridClickOK(data) {
        angular.element('#poNumberQuery').modal('hide');
        this.record.poNumber = data[0].poNumber;
        this.record.siteCode = data[0].siteCode;
        this.record.supplier = data[0].supplier;
        this.record.poLine = data[0].poLine;
        this.record.poReleaseNum = data[0].releaseNum;
        if (!this.record.workOrder) {
            this.record.partNumber = data[0].partNumber;
            this.getAdditionalPartData();
        }
    }

    clearPoRelatedData() {
        this.record.poLine = "";
        this.record.poReleaseNum = "";
        this.record.siteCode = '';
        this.record.supplier = '';
        if (!this.record.workOrder) {
            this.record.partNumber = '';
            this.record.partBuyer = "";
            this.record.partPlanner = "";
            this.record.partDesc = "";
            this.record.supplierName = "";
            this.record.shelfLife = "";
            this.record.msdsNumber = "";
            this.record.roomLifeMinutes = "";
            this.record.requalificationLimit = "";
            this.record.shelfLifeWarningDays = "";
            // mslLevel default value is 1(From Database)
            this.record.mslLevel = "1";
            this.record.shelfLifeWarningHours = "";
            this.record.shelfLifeExpirationDate = "";
            this.record.remainingRoomMinutes = "";
            this.record.shelfLifeWipExpirationDate = "";
            this.record.shelfLifeDaysWip = "";
            this.record.roomLifeWarningMinutes = "";
            this.record.coolerLifeMinutes = "";
            this.record.coolerLifeWarningMinutes = "";
        }
    }

    getDataByPoNumber() {
        if (!this.record.poNumber) {
            this.record.poNumber = '';
            this.clearPoRelatedData();

            return;
        }
        let params = {
            "poNumber":      this.record.poNumber,
            "releaseNumber": this.record.poReleaseNum,
            "poLineNumber":  this.record.poLine,
            "businessUnit":  this.userData.businessUnit,
        };
        this.dataService.getPoNumberList(params)
            .then(result =>  result.data)
            .then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.poLineItemList && data.poLineItemList.length) {
                    this.record.poNumber = data.poLineItemList[0].poNumber;
                    this.record.siteCode = data.poLineItemList[0].siteCode;
                    this.record.supplier = data.poLineItemList[0].supplier;
                    this.record.poLine = data.poLineItemList[0].poLine;
                    this.record.poReleaseNum = data.poLineItemList[0].releaseNum;
                    if (!this.record.workOrder) {
                        this.record.partNumber = data.poLineItemList[0].partNumber;
                        this.getAdditionalPartData();
                    }
                } else {
                    this.clearPoRelatedData();
                }
            });
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    openWorkOrderFindForm () {
        angular.element("#WorkOrderFind").modal("show");
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind ( selectedRow ) {
        angular.element("#WorkOrderFind").modal("hide");
        this.record.workOrder = selectedRow.workOrder;
        this.record.customerId = selectedRow.customerId;
        this.record.project = selectedRow.project;
        this.workOrderModified();
        this.dataChanged();
    }

    workOrderModified() {
        if (this.record.workOrder) {
            let params = {
                "workOrder":    this.record.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getWorkOrder(params).then(data => {
                if (data.data.message) {
                    //Do not display message otherwise it will bother the user while typing the workorder manually
                    // this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    // angular.element('#warningMessNcIdent').modal('show');
                } else if (data.data.workOrder) {
                    let workOrder = data.data.workOrder;
                    this.record.partNumber = workOrder.partNumber;
                    this.loadPartNumberDetails(workOrder.partNumber);
                }
            });
        }
    }

    loadPartNumberDetails(partNumber) {
        if (partNumber) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params).then(data => {
                if (data.data.itemMaster) {
                    this.partInfoFromItemMaster(data.data.itemMaster, data.data.itemMasterExt);
                }
            });
        }
    }

    partInfoFromItemMaster(rec, recExt) {
        this.record.requalificationLimit = recExt ? recExt.requalificationLimit : null;
        this.record.partPlanner = rec.partPlanner;
        this.record.partDesc = rec.partDesc;
        this.record.shelfLife = rec.shelfLife;
        this.record.partBuyer = rec.partBuyer;
        this.record.roomLifeMinutes = recExt ? recExt.roomLifeMinutes : null;
        this.record.msdsNumber = rec.msdsNumber;
        // mslLevel default value is 1(From Database)
        this.record.mslLevel = rec.mslLevel ? rec.mslLevel : '1';
        this.record.shelfLifeWarningDays = recExt ? recExt.shelfLifeWarningDays : null;
        this.record.shelfLifeWarningHours = this.record.shelfLifeWarningDays ? this.record.shelfLifeWarningDays * 24 : null;
        this.record.remainingRoomMinutes = this.record.roomLifeMinutes ? this.record.roomLifeMinutes : null;
        this.record.shelfLifeDaysWip = recExt.shelfLifeDaysWip;
        if (this.record.shelfLife) {
            this.record.shelfLifeExpirationDate = new Date();
            this.record.shelfLifeExpirationDate.setDate(this.record.shelfLifeExpirationDate.getDate() + this.record.shelfLife);
        } else {
            this.record.shelfLifeExpirationDate = "";
        }
        this.record.roomLifeWarningMinutes = recExt ? recExt.roomLifeWarningMinutes : null;
        this.record.coolerLifeMinutes = recExt ? recExt.coolerLifeMinutes : null;
        this.record.coolerLifeWarningMinutes = recExt ? recExt.coolerLifeWarningMinutes : null;
    }
}

export default inventoryController;
