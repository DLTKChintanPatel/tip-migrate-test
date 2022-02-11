// LINT_TAG 90B09C177157A7BDCC79E81C2AF68354840AB1B3522BF5053A0F4A47A80F3493
'use strict';
import $log from 'hlog';
import ManufacturerSiteController from '../manufacturerSite.controller';

class ManufacturerSiteFormViewController extends ManufacturerSiteController {
    constructor(manufacturerSiteFormViewService, dataService, $state, manufacturerSiteDomain, $stateParams, $q, $scope, $location, $timeout, manufacturerSiteService, messageDialogBoxService) {
        super("manufacturerSiteFormView", manufacturerSiteService, dataService, $state, manufacturerSiteDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.manufacturerSiteFormViewService = manufacturerSiteFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.manufacturerSiteService = manufacturerSiteService;
        this.timeout = $timeout;

        let newManufacturerSiteRecord = {
            "businessUnit": this.userData.businessUnit,
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newManufacturerSiteRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('MANUFACTURER_SITE_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_MANUFACTURER_SITE_CHANGES', function () {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_MANUFACTURER_SITE_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(newManufacturerSiteRecord);
        });

        $scope.$on('DELETE_MANUFACTURER_SITE_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('SAVE_MANUFACTURER_SITE_CHANGES', (event) => {
            this.saveData();
        });
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly ||
            (this.domain.newRecord == false &&
                (this.objectIsEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.rstatus != 'A' ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
        }, 0);
    }

    valueChanged() {
        super.recordIsEdited();
    }

    validationCheck() {
        if (!this.record.manufactureSite || this.record.manufactureSite == '') {
            this.focusId = 'manufactureSite';
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_MANUFACTURER_SITE_BEFORE_CONTINUING');
            angular.element('#warningManufacturerSiteForm').modal('show');
            return true;
        }
        if (!this.record.manufactureSiteDesc || this.record.manufactureSiteDesc == '') {
            this.focusId = 'manufactureSiteDesc';
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING');
            angular.element('#warningManufacturerSiteForm').modal('show');
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "manufacturerSite": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit,
        };

        this.manufacturerSiteService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].MANUFACTURER_SITE);
                angular.element('#warningManufacturerSiteForm').modal('show');
            } else if (data.manufacturerSite) {
                if (!params.isNew) {
                    let manufacturerSite = angular.copy(data.manufacturerSite);
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = manufacturerSite;
                    }
                    if (angular.equals(this.domain.currentManufacturerSiteGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentManufacturerSiteGridResults[this.domain.currentRecordIndex] = manufacturerSite;
                    }
                    this.domain.currentSelectedRecord = manufacturerSite;
                    this.record = data.manufacturerSite;
                } else {
                    this.record = data.manufacturerSite;
                    this.domain.originalGridData.push(this.record);
                    this.domain.currentManufacturerSiteGridResults.push(this.record);
                    this.domain.currentRecordIndex = this.domain.currentManufacturerSiteGridResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.currentManufacturerSiteGridResults[this.domain.currentRecordIndex];
                }
                this.timeout(() => {
                    this.clearDomainFlags();
                }, 0);
            }
        });
    }

    warningModalClickOK() {
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = null;
        }
    }
}

export default ManufacturerSiteFormViewController;
