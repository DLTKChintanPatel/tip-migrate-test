// LINT_TAG E81685B63A8F0DD1D8F2E2D5293F1225EED2928E8DA6FA69840ABDBF14AEE6B0
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';
import GridController from './../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from './../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class ExportLicenseController extends ComponentController {
    constructor(name, dataService, exportlicensedomain, exportlicenseservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = exportlicensedomain;
        this.Scope = $scope.vm;
        this.scope = $scope;
        this.$state = $state;
        this.findFormLoaded = {};
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.exportLicenseService = exportlicenseservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain.allAttachmentBarSettings = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("ExportLicenseController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    loadExportLicenseData(onClick) {
        $log.info('loadExportLicenseData');
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.elsn > 0) {
            let params = {
                "elsn":         this.domain.currentSelectedRecord.elsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.dataService.getExportLicenseData(params)
                .then(data => {
                    $log.info('getExportLicenseData: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#elWarningModal').modal('show');
                    } else {
                        this.domain.exportLicenseRelations = data.data.exportLicenseRelations;
                        this.domain.orignialExportLicenseRelations = angular.copy(this.domain.exportLicenseRelations);
                        if (onClick) {
                            this.navToFormViewTab();
                        } else {
                            this.scope.$broadcast('EXPORT_LICENSE_CHANGED');
                        }
                    }
                });
        }
    }

    createNewRecord() {
        this.domain.createRecord();
        this.domain.copycurrentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
        this.domain.currentSelectedRecord = {};
        this.domain.currentSelectedRecord.businessUnit = this.userData.businessUnit;
        this.domain.currentSelectedRecord.RStatus = "A";
        this.domain.currentSelectedRecord.acExportLicensePk = 0;
        this.domain.currentSelectedRecord.exportType = "P";
        this.domain.currentSelectedRecord.exportLicense = "";
        this.domain.currentSelectedRecord.exportLicenseDesc = "";
        this.domain.currentSelectedRecord.exportCommentMtsn = 0;
        this.domain.exportLicenseRelations = [];
        this.$state.go( 'app.exportlicense.exportlicenseformview', {}, { "reload": 'app.exportlicense.exportlicenseformview' } );
        // this.scope.$broadcast('CREATE_EXPORT_LICENSE_DATA');
    }

    saveData() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.scope.$broadcast('UPDATE_DATE_FIELDS_IN_REQUEST');
            if (this.validateCreatingData()) {
                let params = {
                    "exportLicenseRecord":    this.domain.currentSelectedRecord,
                    "exportLicenseRelations": this.domain.exportLicenseRelations,
                    "loginId":                this.userData.loginId,
                    "isNew":                  this.domain.currentSelectedRecord.acExportLicensePk == 0 ? true : false,
                    "isDeleting":             this.isDeleting,
                    "isReactivate":           this.domain.reactivationInProgress,
                    "isCommentUpdating":      this.domain.currentSelectedRecord.isCommentUpdating,
                    "commentText":            this.domain.currentSelectedRecord.memoText
                };

                this.dataService.saveUpdateExportLicenseData(params)
                    .then(data => {
                        $log.info('saveUpdateExportLicenseData: ', data);
                        if (data.data.message) {
                            if (data.data.message == "RECORD_NOT_FOUND") {
                                this.warningMessage = this.vari[0].RECORD_NOT_FOUND;
                                angular.element('#elWarningModal').modal('show');
                            } else if (data.data.message == "EL_LOGIN_IDS_IS_INVALID") {
                                this.warningMessage = this.vari[0].EL_LOGIN_IDS_IS_INVALID;
                                this.warningMessage = this.getReplacedWarningMessage(this.warningMessage, "%1%", data.data.invalidData);
                                angular.element('#elWarningModal').modal('show');
                            } else if (data.data.message == "EL_PART_NUMBERS_IS_INVALID") {
                                this.warningMessage = this.vari[0].EL_PART_NUMBERS_IS_INVALID;
                                this.warningMessage = this.getReplacedWarningMessage(this.warningMessage, "%1%", data.data.invalidData);
                                angular.element('#elWarningModal').modal('show');
                            } else if (data.data.message == "EL_COUNTRY_CODES_IS_INVALID") {
                                this.warningMessage = this.vari[0].EL_COUNTRY_CODES_IS_INVALID;
                                this.warningMessage = this.getReplacedWarningMessage(this.warningMessage, "%1%", data.data.invalidData);
                                angular.element('#elWarningModal').modal('show');
                            } else if (data.data.message == "INVALID_EXPORT_CLASSIFICATION_US") {
                                this.warningMessage = this.vari[0].INVALID_EXPORT_CLASSIFICATION_US;
                                this.warningMessage = this.getReplacedWarningMessage(this.warningMessage, "%1%", data.data.invalidData);
                                angular.element('#elWarningModal').modal('show');
                            } else if (data.data.message == "INVALID_EXPORT_CLASSIFICATION_UK") {
                                this.warningMessage = this.vari[0].INVALID_EXPORT_CLASSIFICATION_UK;
                                this.warningMessage = this.getReplacedWarningMessage(this.warningMessage, "%1%", data.data.invalidData);
                                angular.element('#elWarningModal').modal('show');
                            } else if (data.data.message.includes("DUPLICATE")) {
                                this.warningMessage = this.getVariMessage(data.data.message);
                                //DUPLICATE_RECORD_IN_OTHER_BU
                                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].EXPORT_LICENSE);
                                angular.element('#elWarningModal').modal('show');
                            } else {
                                this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                                angular.element('#elWarningModal').modal('show');
                            }
                            this.isDeleting = false;
                        } else {
                            this.domain.currentSelectedRecord = data.data.exportLicenseRecord;
                            this.domain.exportLicenseRelations = data.data.exportLicenseRelations;
                            this.domain.orignialExportLicenseRelations = angular.copy(this.domain.exportLicenseRelations);
                            this.domain.currentSelectedRecord.isCommentUpdating = false;
                            this.domain.copycurrentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
                            this.updateExportLicenseGridList(params, data.data);
                            this.resetNavFlags();
                            this.scope.$broadcast('RELOAD_DATA');
                            this.isDeleting = false;
                        }
                    });
            }
        });
    }

    isValidExpLicenceExpireDate(prepareDate, expireDate) {
        return !prepareDate || !expireDate || !(this.frmtDateToDateWithoutTime(prepareDate) > this.frmtDateToDateWithoutTime(expireDate));
    }

    validateCreatingData() {
        let isValid = true;
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.acExportLicensePk == 0 && !this.domain.currentSelectedRecord.exportLicense) {
            isValid = false;
        }

        if (!isValid) {
            let warningMessage = this.getVariMessage("PLEASE_ENTER_EXPORT_LICENSE");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return isValid;
        }

        if (this.domain.currentSelectedRecord && !this.isValidExpLicenceExpireDate(this.domain.currentSelectedRecord.exportDatePrepared,
            this.domain.currentSelectedRecord.exportDateValid)) {
            isValid = false;
            let warningMessage = this.getVariMessage("EXPORT_LICENSE_PREPARE_EXPIRE_WARN");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return isValid;
        }

        var duplicateParts = this.getDuplicateParts();
        let duplicateCountry = this.getDuplicateCountryCodes();
        let duplicateLoginIds = this.getDuplicateLoginIds();
        isValid = (duplicateParts.length == 0 && duplicateCountry.length == 0 && duplicateLoginIds.length == 0);
        return isValid;
    }

    updateExportLicenseGridList(params, result) {
        if (this.domain.reactivationInProgress) {
            this.domain.reactivationInProgress = false;
            this.domain.exportLicenseListGridData.splice(this.domain.exportLicenseListGridData.indexOf(params.exportLicenseRecord), 1);
            if (this.domain.exportLicenseListGridData.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.exportLicenseListGridData[0];
            } else {
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = null;
            }
            this.$state.go( 'app.exportlicense.exportlicensegridview', {}, { "reload": 'app.exportlicense.exportlicensegridview' } );
        } else if (params.isNew) {
            this.domain.exportLicenseListGridData.push(result.exportLicenseRecord);
            this.domain.currentRecordIndex = this.domain.exportLicenseListGridData.length - 1;
        } else if (params.isDeleting) {
            this.domain.exportLicenseListGridData.splice(this.domain.exportLicenseListGridData.indexOf(params.exportLicenseRecord), 1);
            this.$state.go( 'app.exportlicense.exportlicensegridview', {}, { "reload": 'app.exportlicense.exportlicensegridview' } );
        }
    }

    deleteWarning() {
        this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element("#elWarningYesNoMess").modal("show");
        this.clickYesSoftWarning = this.deleteRecord;
    }

    deleteRecord() {
        this.isDeleting = true;
        this.saveData();
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.currentSelectedRecord) {
                this.domain.currentSelectedRecord.isCommentUpdating = false;
            }
            this.domain.recordEdited = false;
            this.resetNavFlags();
            this.scope.$broadcast('CANCEL_DATA');
        });
    }

    resetNavFlags() {
        this.domain.saveDataDisable = true; // accessTypeCheck
        this.domain.deleteDisable = (this.domain.exportLicenseListGridData && this.domain.exportLicenseListGridData.length > 0 && this.domain.accessType == "E") ? false : true;
        this.domain.createNewDisable = this.domain.accessType != "E";
    }

    reactivate() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].EXPORT_LICENSE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.domain.currentSelectedRecord.RStatus =  "A";
                    this.domain.reactivationInProgress = true;
                    // this.scope.$broadcast('REACTIVATE_RECORD');
                    this.saveData();
                }
            });
    }

    getLoginRecordsFromDomain(element) {
        return element.recordType == "L";
    }

    getCountryRecordsFromDomain(element) {
        return element.recordType == "C";
    }

    getUpperPartRecordsFromDomain(element) {
        return element.recordType == "U";
    }

    getLowerPartRecordsFromDomain(element) {
        return element.recordType == "P";
    }

    prevRecord() {
        if (this.domain.exportLicenseListGridData && this.domain.exportLicenseListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.domain.currentSelectedRecord = this.domain.exportLicenseListGridData[this.domain.currentRecordIndex];
            this.domain.copycurrentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
            this.loadExportLicenseData(false);
        }
    }

    nextRecord() {
        if (this.domain.exportLicenseListGridData && this.domain.exportLicenseListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.exportLicenseListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.domain.currentSelectedRecord = this.domain.exportLicenseListGridData[this.domain.currentRecordIndex];
            this.domain.copycurrentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
            this.loadExportLicenseData(false);
        }
    }

    firstRecord() {
        if (this.domain.exportLicenseListGridData && this.domain.exportLicenseListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = this.domain.exportLicenseListGridData[this.domain.currentRecordIndex];
            this.domain.copycurrentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
            this.loadExportLicenseData(false);
        }
    }

    lastRecord() {
        if (this.domain.exportLicenseListGridData && this.domain.exportLicenseListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.exportLicenseListGridData.length - 1;
            this.domain.currentSelectedRecord = this.domain.exportLicenseListGridData[this.domain.currentRecordIndex];
            this.domain.copycurrentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
            this.loadExportLicenseData(false);
        }
    }

    allowPrev() {
        return (this.domain.exportLicenseListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.exportLicenseListGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.exportLicenseListGridData.length - 1)) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.exportlicense.exportlicensegridview');
    }

    navToFormViewTab() {
        this.$state.go('app.exportlicense.exportlicenseformview');
    }

    dataChanged() {
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
    }

    getReplacedWarningMessage(warningMessage, patterToBePlaced, dataValue) {
        return warningMessage.replace(patterToBePlaced, dataValue);
    }

    getDuplicateParts() {
        var upperParts = this.domain.exportLicenseRelations.filter(this.getUpperPartRecordsFromDomain).map(x => x.partNumber);
        var upperDuplicates = this.getDuplicateRecords(upperParts);
        if (upperDuplicates.length > 0) {
            this.warningMessage = this.vari[0].DUPLICATE_UPPER_PART_NUMBER_RECORDS_EXISTS;
            this.warningMessage = this.warningMessage.replace("%1%", upperDuplicates.join());
            angular.element('#elWarningModal').modal('show');
            return upperDuplicates;
        }

        var lowerParts = this.domain.exportLicenseRelations.filter(this.getLowerPartRecordsFromDomain).map(x => x.partNumber);
        var lowerDuplicates = this.getDuplicateRecords(lowerParts);
        if (lowerDuplicates.length > 0) {
            this.warningMessage = this.vari[0].DUPLICATE_LOWER_PART_NUMBER_RECORDS_EXISTS;
            this.warningMessage = this.warningMessage.replace("%1%", lowerDuplicates.join());
            angular.element('#elWarningModal').modal('show');
            return lowerDuplicates;
        }

        return [];
    }

    getDuplicateCountryCodes() {
        let countryCodes = this.domain.exportLicenseRelations.filter(this.getCountryRecordsFromDomain).map(x => x.countryCode);
        let countryCodeDuplicates = this.getDuplicateRecords(countryCodes);
        if (countryCodeDuplicates.length > 0) {
            this.warningMessage = this.vari[0].DUPLICATE_COUNTRY_CODE_RECORD_EXPORT_REL_EXIST;
            this.warningMessage = this.warningMessage.replace("%1%", countryCodeDuplicates.join());
            angular.element('#elWarningModal').modal('show');
            return countryCodeDuplicates;
        }
        return [];
    }

    getDuplicateLoginIds() {
        let loginIds = this.domain.exportLicenseRelations.filter(this.getLoginRecordsFromDomain).map(x => x.loginid);
        let loginIdDuplicates = this.getDuplicateRecords(loginIds);
        if (loginIdDuplicates.length > 0) {
            this.warningMessage = this.vari[0].DUPLICATE_LOGIN_RECORD_EXPORT_REL_EXIST;
            this.warningMessage = this.warningMessage.replace("%1%", loginIdDuplicates.join());
            angular.element('#elWarningModal').modal('show');
            return loginIdDuplicates;
        }
        return [];
    }

    getDuplicateRecords(list) {
        list.sort();
        let results = [];
        for (let i = 0; i < list.length - 1; i++) {
            if (list[i + 1] == list[i]) {
                results.push(list[i]);
            }
        }
        return results;
    }
}

export default ExportLicenseController;
