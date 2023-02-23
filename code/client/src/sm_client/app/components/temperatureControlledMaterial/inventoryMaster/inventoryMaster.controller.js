// LINT_TAG 33657FAA97ECE50595994698CBBE6EEDBCA93413EC5A48AF4446D79F0D5892A8
'use strict';
import ComponentController from './../../components.controller';
import { openLoginIdFindForm } from './../../common/loginIdFindForm/loginIdFindForm.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import moment from 'moment';
import QRCode from 'qrcode';
import lodash, { min, max } from 'lodash';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance
} from '../../grid/grid.controller';

const DECIMAL_POINT_LIMIT_FOR_INITIAL_QTY = 4;

class InventoryMasterController extends ComponentController {
    constructor(name, dataService, $state, $q, $scope, inventoryMasterDomain, inventoryMasterService, $stateParams, $compile, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, inventoryMasterDomain);
        this.domain = inventoryMasterDomain;
        this.inventoryMasterService = inventoryMasterService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.$compile = $compile;
        this.$scope = $scope;
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        this.name = name;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.domain.isImUpdating = false;
        this.domain.isImCreating = false;
        this.requalificationCommentText = '';
        this.domain.allAttachmentBarSettings = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(this);
        this.domain.supplierRestricted = this.domain.supplierRestrictionObj.supplierRestricted;
        this.inventoryMasterListGridContainer = this.enums.INVENTORY_MASTER_LIST_GRID_CONTAINER;
        this.copyRecordGeneratorGridContainer = this.enums.COPY_RECORD_GENERATOR_GRID_CONTAINER;
        this.copyRecordGeneratorGridConfig = this.getCopyRecordGeneratorGridConfig();
        if (!this.vari) {
            this.initLanguage(this.timeout);
        }

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            let doLogout = this.cleanup('tip:logout');
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.getImSetup();
        this.getPwAdmin();
        this.activate();
        this.setRequalificationAttachmentConfig();
        this.setChangeStatusAttachmentConfig();
        this.setAccess();
        this.getActiveStatuses();
        this.getPwAdmin();
        this.prepareWarningMessageList();

        this.qrOpts = {
            "margin": 1,
        };

        this.qrImage = angular.element("#inventorymaster-qrcode")[0];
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

    downloadReport(reportType) {
        if (this.validateRequestData()) {
            let selectedInventoryList = this.prepParamsForReport();
            let params =  {
                "inventoryList": selectedInventoryList,
                "businessUnit":  this.userData.businessUnit
            };
            downloadFileFromServer('PUT', 'tcm/get' + reportType, params);
        }
    }

    validateRequestData() {
        if (this.domain.currentSelectedIM.inventoryItemNumber) {
            return true;
        } else {
            return false;
        }
    }

    // constructDownloadForm(reportType) {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + "tcm/get" + reportType;
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm(form);

    //     document.body.appendChild(form);

    //     return form;
    // }

    // addFieldsToDownloadForm(form) {
    //     let params = this.prepParamsForReport();

    //     Object.keys(params).forEach(function (key) {
    //         var value = params[key];

    //         var hiddenField = document.createElement("input");
    //         hiddenField.setAttribute("type", "hidden");
    //         hiddenField.setAttribute("name", key);
    //         hiddenField.setAttribute("value", value);

    //         form.appendChild(hiddenField);
    //     });
    // }

    prepParamsForReport() {
        this.selectedInventoryData = [];
        if (!this.$state.current.name.includes('inventorymasterlist')) {
            let currentInventoryMasterRecord = lodash.cloneDeep(this.domain.currentSelectedIM);
            this.selectedInventoryData.push(currentInventoryMasterRecord);
        } else {
            this.selectedInventoryData = lodash.cloneDeep(this.domain.curretnlySelectedInventoryMasterRows);
        }
        let selectedInventorySize = lodash.size(this.selectedInventoryData);
        let inventoryList = [];
        for (let inventoryItem = 0; inventoryItem < selectedInventorySize; inventoryItem++) {
            let params = {};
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
        const self = this;
        this.dataService.getInvAndInInventoryStatuses({ "businessUnit": self.userData.businessUnit })
            .then(data => {
                self.domain.defaultForNewStatus = data.data.defaultStatus;
            });

        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getInventoryStatusByStatusType(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.messageDialogBoxService(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.allInventoryStatusList = data.inventoryStatusList ? data.inventoryStatusList : [];
                    self.domain.activeStatuses = this.domain.allInventoryStatusList
                        .filter(row => row.status == this.enums.INVENTORY_STATUS_TYPES.INV)
                        .map(row => row.title)
                        .sort();
                    self.domain.statusListForChangeStatus = this.domain.allInventoryStatusList
                        .filter(row => row.status != this.enums.INVENTORY_STATUS_TYPES.OUT)
                        .map(row => row.title)
                        .sort();
                    self.domain.allInventoryStatusListForChangeStatus = this.domain.allInventoryStatusList
                        .map(row => row.title)
                        .sort();
                    self.domain.outStatusListForChangeStatus = this.domain.allInventoryStatusList
                        .filter(row => row.status == this.enums.INVENTORY_STATUS_TYPES.OUT)
                        .map(row => row.title)
                        .sort();
                }
            });
    }

    getImSetup() {
        const self = this;
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getTcmImSetup(params)
            .then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.imSetup = data.data.imSetup;
                }
            });
    }

    loadGtLocationList() {
        if (!this.domain.gtLocationList || this.domain.gtLocationList.length == 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "status":       "A",
            };
            this.dataService.listStockRoomLocation(params)
                .then(data => {
                    data = data.data;
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList.unshift({});
                    }
                });
        }
    }

    getPwAdmin(e) {
        if (!this.domain.pwAdmin || Object.keys(this.domain.pwAdmin).length == 0) {
            const self = this;
            let params = {
                "businessUnit": this.userData.businessUnit,
                "moduleType":   'TCM'
            };

            this.dataService.getModuleSetupData(params)
                .then(data => {
                    if (data.data.message) {
                        this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        self.domain.pwAdmin = data.data.tcmPwadmin;
                        $('#inventoryMasterMemo').attr('contenteditable', data.data.tcmPwadmin.limitChangeInventoryStatusOnly === 'F');
                        $('#changeStatusMemo').attr('contenteditable', data.data.tcmPwadmin.limitChangeInventoryStatusOnly === 'F');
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

    saveRequalificationAttachments(attachmentGrp) {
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

    saveChangeStatusAttachment(attachmentGrp) {
        this.domain.currentSelectedIM.changeStatusAttachmentGrp = attachmentGrp;
    }

    openChangeStatusPrompt() {
        const self = this;
        self.getMemoText();
        self.domain.statusChangedBy = this.userData.loginId;
        self.domain.inventoryStatus = this.domain.currentSelectedIM.inventoryStatus;
        angular.element('#changeStatus').modal('show');
    }

    changeStatusClickOk() {
        const self = this;
        angular.element('#changeStatus').modal('hide');
        self.changeStatus();
    }

    cancelChangeStatus () {
        cancelAttachmentBars([ this.changeStatusAttachmentSettings ]);
    }

    changeStatus() {
        saveAttachmentBars([ this.changeStatusAttachmentSettings ]).then(() => {
            const self = this;
            const params = {
                "inventory":      {},
                "businessUnit":   self.userData.businessUnit,
                "commentUpdated": true,
                "commentText":    self.domain.changeStatusComment,
                "isNew":          false
            };

            Object.assign(params.inventory, self.domain.currentSelectedIM);
            params.inventory.dateRevised = new Date();
            params.inventory.revision = self.domain.currentSelectedIM.revision + 1;
            params.inventory.revisedBy = self.domain.statusChangedBy;
            params.inventory.inventoryStatus = self.domain.inventoryStatus;

            self.formateBeforeSaving(params);

            self.dataService.saveOrUpdateInventory(params)
                .then((data) => {
                    Object.assign(self.domain.currentSelectedIM, data.data.inventory);
                    let index = self.domain.inventoryMasterListGridData.indexOf(self.domain.inventoryMasterListGridData[self.domain.currentIMIndex]);
                    if (index != -1) {
                        self.domain.inventoryMasterListGridData[index] = self.domain.currentSelectedIM;
                    }
                    self.domain.currentInventoryMasterListGridResults[self.domain.currentIMIndex] = self.domain.currentSelectedIM;
                    this.domain.allInventoryStatusList.forEach(row => {
                        if (row.title == self.domain.currentSelectedIM.inventoryStatus) {
                            self.domain.currentSelectedIM.statusType = row.status;
                        }
                    });
                    this.$scope.$broadcast('INVENTORY_MASTER_RECORD_CHANGED');
                });
        });
    }

    formateBeforeSaving(params) {
        const self = this;
        if (!params.inventory.dateRevised) {
            params.inventory.dateRevised = self.dateToFrmtDateDetailed(new Date());
        }

        if (self.domain.recordEdited && !self.domain.newRecord) {
            params.inventory.revision++;
            params.inventory.revisedBy = self.userData.loginId;
        }

        if (self.domain.newRecord) {
            if (!params.inventory.dateOfInventory) {
                params.inventory.dateOfInventory = self.dateToFrmtDateDetailedWithoutAmPm(new Date());
            }
            if (!params.inventory.shelfLifeExpirationDate && self.record.shelfLife) {
                params.inventory.shelfLifeExpirationDate = self.dateToFrmtDate(new Date(moment().add(self.record.shelfLife, 'd')));
            }
        }

        if (typeof params.inventory.dateOfInventory === 'object') {
            params.inventory.dateOfInventory = self.dateToFrmtDateDetailedWithoutAmPm(params.inventory.dateOfInventory);
        }

        if (typeof params.inventory.dateRevised === 'object') {
            params.inventory.dateRevised = self.dateToFrmtDateDetailed(params.inventory.dateRevised);
        }

        if (typeof params.inventory.shelfLifeExpirationDate === 'object') {
            params.inventory.shelfLifeExpirationDate = self.dateToFrmtDate(params.inventory.shelfLifeExpirationDate);
        } else if (this.isNullOrEmpty(params.inventory.shelfLifeExpirationDate)) {
            params.inventory.shelfLifeExpirationDate = null;
        }

        if (typeof params.inventory.dateReceiverCompleted === 'object') {
            params.inventory.dateReceiverCompleted = self.dateToFrmtDateDetailed(params.inventory.dateReceiverCompleted);
        }

        if (typeof params.inventory.manufactureDate === 'object') {
            params.inventory.manufactureDate = self.dateToFrmtDate(params.inventory.manufactureDate);
        }

        if (typeof params.inventory.shelfLifeWipExpirationDate === 'object') {
            params.inventory.shelfLifeWipExpirationDate = self.dateToFrmtDateDetailedWithoutAmPm(params.inventory.shelfLifeWipExpirationDate);
        }

        if (typeof params.inventory.dateContainerOpened === 'object') {
            params.inventory.dateContainerOpened = self.dateToFrmtDateDetailed(params.inventory.dateContainerOpened);
        }

        if (typeof params.inventory.lifeLimitExpDate === 'object') {
            params.inventory.lifeLimitExpDate = self.dateToFrmtDate(params.inventory.lifeLimitExpDate);
        }
    }

    getMemoText() {
        if (this.domain.currentSelectedIM.commentMtsn && this.domain.currentSelectedIM.commentMtsn > 0) {
            let params = {
                "rStatus":      'A',
                "mtsn":         this.domain.currentSelectedIM.commentMtsn,
                "moduleType":   'TCM',
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getMemo(params)
                .then(data => {
                    if (data.data.message) {
                        this.scope.$emit('SET_WARNING_MESS', data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.domain.changeStatusComment = data.data.memoHtml;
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
        this.$scope.$broadcast('INVENTORY_MASTER_RECORD_CHANGED');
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
        return this.$state.current.name != "app.inventorymaster.inventory" || this.domain.recordEdited || this.domain.isScreenReadOnly || !this.domain.currentSelectedIM || !this.domain.currentSelectedIM.tcmInventoryPk || this.domain.pwAdmin.limitChangeInventoryStatusOnly  === 'T';
    }
    saveChanges() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.$scope.$broadcast('SAVE_CHANGES');
        });
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.clearFlags();
            this.$scope.$broadcast('INVENTORY_MASTER_RECORD_CHANGED');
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
        // this.domain.currentSelectedIM.inventoryItemNumber = '';
        this.$scope.$broadcast('INVENTORY_MASTER_RECORD_CHANGED');
        this.$state.go('app.inventorymaster.inventory');
        if (this.qrImage) {
            this.qrImage.src = "";
        }
    }

    openRequalificationPrompt() {
        const self = this;
        self.domain.requalificationAttachmentGrp = 0;
        self.requalificationAttachSettings.attachmentGrp = 0;
        self.requalificationCommentText = '';
        self.domain.requalifiedBy = this.userData.loginId;
        angular.element('#requalification').modal('show');
    }

    getRequalificationMemoText(commentMtsn) {
        this.memoEdited = false;
        if (commentMtsn && commentMtsn > 0) {
            let params = {
                "rStatus":      'A',
                "mtsn":         commentMtsn,
                "moduleType":   'TCM',
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getMemo(params)
                .then(data => {
                    if (data.data.message) {
                        this.scope.$emit('SET_WARNING_MESS', data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.domain.requalificationCommentText = data.data.memoHtml;
                    }
                });
        } else {
            this.domain.requalificationCommentText = '';
        }
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
        angular.element('#loginIdQuery').on('hide.bs.modal', () => {
            angular.element('#loginIdQuery').on('hide.bs.modal', () => {
            });
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.domain.requalifiedBy = selectedRowsData[0].loginId;
        }
    }

    cancelRequalification () {
        cancelAttachmentBars([ this.requalificationAttachSettings ]);
    }

    saveRequalification(checkCured = true, updateCured = false) {
        saveAttachmentBars([ this.requalificationAttachSettings ]).then(() => {
            const self = this;
            const params = {
                "requalificationRecord": {
                    "tcmInventoryPk":                 self.domain.currentSelectedIM.tcmInventoryPk,
                    "requalifiedBy":                  self.domain.requalifiedBy,
                    "dateOfRequalification":          self.domain.dateOfRequalification ? self.dateToFrmtDate(self.domain.dateOfRequalification) : "",
                    "authorizingDocument":            self.domain.authorizingDocument,
                    "currentShelfLifeExpirationDate": self.domain.currentSelectedIM.shelfLifeExpirationDate,
                    "currrentRemainingRoomMinutes":   self.domain.currentSelectedIM.remaininingRoomMinutes,
                    "newShelfLifeExpirationDate":     self.domain.newShelfLifeExpirationDate,
                    "newShelfLifeWipExpirationDate":  self.domain.newShelfLifeWipExpirationDate,
                    "newRemainingRoomMinutes":        self.domain.newRemainingRoomMinutes,
                    "newLifeLimitExpDate":            self.domain.newLifeLimitExpDate,
                    "currentLifeLimitExpDate":        self.domain.currentSelectedIM.lifeLimitExpDate,
                    "commentsMtsn":                   0,
                    "rStatus":                        'A',
                    "businessUnit":                   self.userData.businessUnit,
                    "attachmentGrp":                  self.domain.requalificationAttachmentGrp
                },
                // "currentShelfLifeWipExpirationDate": self.domain.currentSelectedIM.shelfLifeWipExpirationDate,
                "newShelfLifeWipExpirationDate": self.dateToFrmtDateDetailedWithoutAmPm(self.domain.newShelfLifeWipExpirationDate),
                "commentText":                   self.requalificationCommentText,
                "commentUpdated":                true,
                "businessUnit":                  self.userData.businessUnit,
                "rStatus":                       'A',
                "checkCured":                    checkCured,
                "updateCured":                   updateCured
            };

            self.formatRequalificationRecord(params.requalificationRecord);

            self.validateRequalificationData(params.requalificationRecord)
                .then(validationData => {
                    if (validationData.data === true) {
                        self.dataService.requalifyInventory(params)
                            .then(data => {
                                if (data.message === 'INVALID_LOGIN_ID') {
                                    let warningMessage = self.vari[0].ENTER_VALID_LOGIN_ID;
                                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                                    angular.element('#requalifiedByInput').focus();
                                } else if (data.message === 'ALLOCATED_MATERIAL_NOT_CURED_YES_NO') {
                                    self.warningMessageYesNoCancel = self.vari[0][data.message];
                                    angular.element("#warningMessYesNoCancel").modal("show");
                                } else {
                                    angular.element('#requalification').modal('hide');
                                    const newRequalificationPerformed = self.domain.currentSelectedIM.requalificationPerformed + 1;
                                    self.updateCurrentImAfterRequalification('requalificationPerformed', newRequalificationPerformed);
                                    self.updateCurrentImAfterRequalification('shelfLifeExpirationDate', self.domain.newShelfLifeExpirationDate);
                                    self.updateCurrentImAfterRequalification('shelfLifeWipExpirationDate', self.domain.newShelfLifeWipExpirationDate);
                                    self.updateCurrentImAfterRequalification('remainingRoomMinutes', self.domain.newRemainingRoomMinutes);
                                    self.updateCurrentImAfterRequalification('lifeLimitExpDate', self.domain.newLifeLimitExpDate);
                                    self.updateCurrentImAfterRequalification('dateRevised', new Date());
                                    self.updateCurrentImAfterRequalification('revision', self.domain.currentSelectedIM.revision + 1);
                                    self.domain.clearRequalificationData();
                                    self.$scope.$broadcast('INVENTORY_MASTER_RECORD_CHANGED');
                                }
                            });
                    } else {
                        if (validationData.warningMessage) {
                            self.messageDialogBoxService.show(validationData.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.timeout(() => {
                                    angular.element(validationData.focusElement).focus();
                                }, 100);
                            });
                        } else {
                            this.timeout(() => {
                                angular.element(validationData.focusElement).focus();
                            }, 100);
                        }
                    }
                });
        });
    }

    updateCurrentImAfterRequalification(key, value) {
        const self = this;
        let index = self.domain.inventoryMasterListGridData.indexOf(self.domain.currentInventoryMasterListGridResults[self.domain.currentIMIndex]);
        self.domain.currentSelectedIM[key] = value;
        if (index != -1) {
            self.domain.inventoryMasterListGridData[index][key] = value;
        }
        self.domain.currentInventoryMasterListGridResults[self.domain.currentIMIndex][key] = value;
    }

    formatRequalificationRecord(record) {
        const self = this;
        if (typeof record.currentShelfLifeExpirationDate === 'object') {
            record.currentShelfLifeExpirationDate = self.dateToFrmtDate(record.currentShelfLifeExpirationDate);
        }

        if (typeof record.newShelfLifeExpirationDate === 'object') {
            record.newShelfLifeExpirationDate = self.dateToFrmtDate(record.newShelfLifeExpirationDate);
        }

        if (typeof record.currentShelfLifeWipExpirationDate === 'object') {
            record.currentShelfLifeWipExpirationDate = self.dateToFrmtDateDetailedWithoutAmPm(record.currentShelfLifeWipExpirationDate);
        }

        if (typeof record.newShelfLifeWipExpirationDate === 'object') {
            record.newShelfLifeWipExpirationDate = self.dateToFrmtDateDetailedWithoutAmPm(record.newShelfLifeWipExpirationDate);
        }

        if (typeof record.newLifeLimitExpDate === 'object') {
            record.newLifeLimitExpDate = self.dateToFrmtDate(record.newLifeLimitExpDate);
        }

        if (typeof record.currentLifeLimitExpDate === 'object') {
            record.currentLifeLimitExpDate = self.dateToFrmtDate(record.currentLifeLimitExpDate);
        }
    }

    validateRequalificationData(record) {
        const self = this;
        const validationPromise = new Promise((resolve, reject) => {
            this.dataService.getCurrentDBTime().then(result => result.data).then(timeData => {
                let date = this.frmtDateToDateWithoutTime(timeData.currentDate);
                if (!record.requalifiedBy) {
                    let warningMessage = self.vari[0].ENTER_VALID_LOGIN_ID;
                    resolve({ "data": false, warningMessage, "focusElement": '#requalifiedByInput' });
                } else if (!record.newShelfLifeExpirationDate) {
                    let warningMessage = self.vari[0].INVALID_NEW_SHELF_LIFE_EXPIRATION_DATE;
                    resolve({ "data": false, warningMessage, "focusElement": '#newShelfLife' });
                } else if (!record.newShelfLifeWipExpirationDate && record.currentShelfLifeWipExpirationDate) {
                    let warningMessage = self.vari[0].INVALID_NEW_SHELF_LIFE_WIP_EXPIRATION_DATE;
                    resolve({ "data": false, warningMessage, "focusElement": '#newShelfLifeWip' });
                } else if (!record.newRemainingRoomMinutes) {
                    let warningMessage = self.vari[0].INVALID_NEW_REMAINING_ROOM_MINUTES;
                    resolve({ "data": false, warningMessage, "focusElement": '#newRoomMinutes' });
                } else if (!record.dateOfRequalification) {
                    let warningMessage = self.vari[0].PLEASE_ENTER_A_DATE_OF_REQUALIFICATION_VALUE;
                    resolve({ "data": false, warningMessage, "focusElement": '#newDateOfRequalification' });
                } else if (record.newShelfLifeExpirationDate && new Date(record.newShelfLifeExpirationDate) < date) {
                    return this.messageDialogBoxService.show("SHELF_LIFE_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            if (record.newShelfLifeWipExpirationDate && new Date(record.newShelfLifeWipExpirationDate) < date) {
                                return this.messageDialogBoxService.show("SHELF_LIFE_WIP_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        if (record.newLifeLimitExpDate && new Date(record.newLifeLimitExpDate) < date) {
                                            return this.messageDialogBoxService.show("LIFE_LIMIT_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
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
                                    return this.messageDialogBoxService.show("LIFE_LIMIT_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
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
                    return this.messageDialogBoxService.show("SHELF_LIFE_WIP_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            if (record.newLifeLimitExpDate && new Date(record.newLifeLimitExpDate) < date) {
                                return this.messageDialogBoxService.show("LIFE_LIMIT_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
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
                    return this.messageDialogBoxService.show("LIFE_LIMIT_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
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
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord();
                }
            });
    }

    deleteOrReactivateSelectedRecord(skipReceiverValidation) {
        let params = {
            "tcmInventoryPk":         this.domain.currentSelectedIM.tcmInventoryPk,
            "businessUnit":           this.userData.businessUnit,
            "risn":                   this.domain.currentSelectedIM.risn,
            "inventoryItemNumber":    this.domain.currentSelectedIM.inventoryItemNumber,
            "skipReceiverValidation": skipReceiverValidation,
            "rStatus":                this.domain.currentSelectedIM.rStatus,
        };

        this.dataService.deleteOrReactivateInventory(params).then(response => {
            let data = response.data;
            if (data.message) {
                let warningMessage = "";
                if (this.yesNoModalMessageList.includes(data.message)) {
                    warningMessage = this.populateWarningMessageReplaceableValues(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(result => {
                        if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.deleteOrReactivateSelectedRecord(true);
                        }
                    });
                } else {
                    warningMessage = this.populateWarningMessageReplaceableValues(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.removeFromGrid();
            }
        });
    }

    populateWarningMessageReplaceableValues(message) {
        let warningMessage = this.getVariMessage(message);
        if (this.receiveNumberWarnMessages.includes(message)) {
            warningMessage = warningMessage.replace("%1%", this.domain.currentSelectedIM.receiverNumber);
        }
        return warningMessage;
    }

    removeFromGrid() {
        this.domain.currentInventoryMasterListGridResults.splice(this.domain.currentIMIndex, 1);
        this.domain.inventoryMasterListGridData = this.domain.inventoryMasterListGridData.filter(item => !angular.equals(item, this.domain.currentSelectedIM));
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
        this.$scope.$broadcast('INVENTORY_MASTER_RECORD_CHANGED');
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
            angular.element('#copyRecordModal').modal('show');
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
                return this.dataService.getRIIdent(params).then(response => {
                    let data = response.data;
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let transactionList = data.transactList;
                        result.associatedRecordQty = data.riRecord.lotQty;
                        transactionList.forEach(item => {
                            if (!this.isNullOrEmpty(item.inventoryItemNumber)) {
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
            return this.dataService.getTcmInventoryList(params)
                .then(response => {
                    let data = response.data;
                    if (data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                        this.warningMessage = data.message;
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let inventoryMasterRecords = data.inventoryRecords;
                        result.associatedContainerQty = max([ result.associatedContainerQty, inventoryMasterRecords.length - 1 ]);
                        if (inventoryMasterRecords.length > 0) {
                            result.associatedRecordQty = data.inventoryRecords[0].workOrderQty;
                        }
                    }
                    return result;
                });
        }
        return new Promise((resolve, reject) => {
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
        let tempCondition = {};
        tempCondition.columnValue = columnVal;
        tempCondition.operationValue = operationVal;
        tempCondition.criteriaValue = [ criteriaVal ];
        return tempCondition;
    }

    startCopyRecord() {
        let dataGrid = getGridInstance(this.copyRecordGeneratorGridContainer);
        dataGrid.saveEditData().then((e) => {
            let numberOfCopiesValidation = this.validateNumberOfCopies();
            if (numberOfCopiesValidation.validation) {
                angular.element('#copyRecordModal').modal('hide');
                this.domain.copyRecordWIP = true;
                this.createIm();
            
            } else {
                angular.element('#copyRecordModal').modal('hide');
                this.messageDialogBoxService.show(numberOfCopiesValidation.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    angular.element('#copyRecordModal').modal('show');
                    let rowIndex = numberOfCopiesValidation.duplicateIndex;
                    if (rowIndex >= 0) {
                        let dataGrid = getGridInstance(this.copyRecordGeneratorGridContainer);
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

        if (Number.isInteger(this.domain.numberOfCopies)) {
            if (!(minNumber <= this.domain.numberOfCopies && this.domain.numberOfCopies <= maxNumber)) {
                validateResult.validation = false;
                validateResult.warningMessage = this.getVariMessage("INVALID_NUMERIC_RANGE_MIN_MAX").replace('%1%', minNumber.toString())
                    .replace('%2%', maxNumber.toString());
            } else {
                if (!this.isNullOrEmpty(this.associatedRecordValue)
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
                            duplicateIndex = duplicateIndex < 0 ? max([ duplicateIndex, index1 ]) : min([ duplicateIndex, index1 ]);
                        }
                        for (let index2 = index1 + 1; index2 < containerListSize; index2++) {
                            if (containerList[index1] == containerList[index2]) {
                                duplicateIndex = duplicateIndex < 0 ? max([ duplicateIndex, index1 ]) : min([ duplicateIndex, index1 ]);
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
                        val = this.dateToFrmtDateDetailedWithoutAmPm(val);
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
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'vm.domain.pwAdmin.limitChangeInventoryStatusOnly != "F"';
        editorConfig.bindingOptions = {
            "value":    'vm.requalificationCommentText',
            "readOnly": 'vm.domain.pwAdmin.limitChangeInventoryStatusOnly != "F"',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigChangeStatusMemo() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly || vm.domain.pwAdmin.limitChangeInventoryStatusOnly === "T"';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.changeStatusComment',
            "readOnly": 'vm.domain.isScreenReadOnly || vm.domain.pwAdmin.limitChangeInventoryStatusOnly === "T"',
            "disabled": 'false'
        };
        return editorConfig;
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
            let dataGrid = getGridInstance(this.copyRecordGeneratorGridContainer);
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

    getNextContainerVal(lotCode, partNumber) {
        let params = {
            "lotCode":    lotCode,
            "partNumber": partNumber
        };
        return this.dataService.getMaxContainerVal(params)
            .then(data => {
                let container = this.calculateNextContainerVal(data.data.maxContainerValue);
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
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.inventoryMasterService.getCopyGeneratorGridListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled":                 false,
            "allowExportSelectedData": false
        };
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false
        },
        gridConfig.allowColumnReordering = false;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'single'
        },
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": 'true',
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow') {
                if (e.dataField == 'initialContainerQty') {
                    e.editorOptions.onValueChanged = (args) => {
                        let value = args.value ?
                            this.convertToProperDecimalValueForQty(args.value)
                            : 0;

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

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function(index, col) {
                if (col.dataField === 'container') {
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.container,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value.toUpperCase());
                                }
                            });
                    };
                }
            });
        };

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes([ e.rowIndex ]);
        };

        return gridConfig;
    }

    updateCopyModalCalculation(previousValue, newValue) {
        this.domain.gridListTotal = this.convertToProperDecimalValueForQty(this.convertToProperDecimalValueForQty(this.domain.gridListTotal)
            + this.convertToProperDecimalValueForQty(newValue) - this.convertToProperDecimalValueForQty(previousValue));
        this.domain.grandTotal = this.convertToProperDecimalValueForQty(this.convertToProperDecimalValueForQty(this.domain.gridListTotal)
            + this.convertToProperDecimalValueForQty(this.domain.associatedContainerQty)
            + this.convertToProperDecimalValueForQty(this.domain.currentSelectedIM.initialContainerQty)
            - this.convertToProperDecimalValueForQty(this.domain.duplicateAssociatedContainerQty));
    }

    convertToProperDecimalValueForQty(value) {
        return this.convertToProperDecimalValue(value, DECIMAL_POINT_LIMIT_FOR_INITIAL_QTY);
    }

    isValidInitialRecordQuantity(value) {
        let warningMessage, minNumber = 0, maxNumber = 10000000000;
        if ( value <= minNumber ) {
            warningMessage = this.getVariMessage("INITIAL_CONTAINER_QUANTITY_MIN").replace('%1%', minNumber.toString());
        } else if ( value >= maxNumber ) {
            warningMessage = this.getVariMessage("INITIAL_CONTAINER_QUANTITY_MAX").replace('%1%', maxNumber.toString());
        }
        if (warningMessage) {
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }
}

export default InventoryMasterController;
