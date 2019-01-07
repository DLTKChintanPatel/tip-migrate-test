// LINT_TAG 94F2D7316A2A4290092CFFD245F5CCEFED989F05B5E4392363463C8D5ADF9905
'use strict';
import $log from 'hlog';
import ManufacturerController from '../manufacturer.controller'
import { openCountryCodeFindForm } from "../../../common/countryCodeFindForm/countryCodeFindForm.controller";
class ManufacturerFormViewController extends ManufacturerController {
    constructor(manufacturerFormViewService, dataService, $state, manufacturerDomain, $stateParams, $q, $scope, $location, $timeout, manufacturerService) {
        super("manufacturerFormView", manufacturerFormViewService, dataService, $state, manufacturerDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.manufacturerFormViewService = manufacturerFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.manufacturerService = manufacturerService;
        this.timeout = $timeout;
        let newManufacturerRecord = {
            businessUnit: this.userData.businessUnit,
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newManufacturerRecord)
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('MANUFACTURER_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_MANUFACTURER_CHANGES', function () {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_MANUFACTURER_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(newManufacturerRecord);
        });

        $scope.$on('DELETE_MANUFACTURER_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('SAVE_MANUFACTURER_CHANGES', (event) => {
            this.saveData();
        });
    }

    isFieldReadOnly(){
        return this.domain.screenReadOnly 
                || (this.domain.newRecord == false 
                    && (this.objectIsEmpty(this.domain.currentSelectedRecord)
                        || this.domain.currentSelectedRecord.rstatus != 'A'
                        || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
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
        if (!this.record.manufacturer || this.record.manufacturer == '') {
            this.focusId = 'manufacturer';
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_MANUFACTURER_BEFORE_CONTINUING');
            angular.element('#warningManufacturerForm').modal('show');
            return true;
        }
        if (!this.record.country || this.record.country == '') {
            this.focusId = 'countryCode';
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_VALID_COUNTRY_BEFORE_CONTINUING');
            angular.element('#warningManufacturerForm').modal('show');
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            manufacturerRecord: {
                ...this.record,
                rstatus: this.domain.newRecord ? 'A' : this.record.rstatus
            },
            isNew: this.domain.newRecord
        };

        if (this.domain.newRecord) {
            params.manufacturerRecord = {
                ...params.manufacturerRecord,
                manufacturer: this.record.manufacturer
            }
        }

        this.manufacturerFormViewService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                angular.element('#warningManufacturerForm').modal('show');
            } else if (data.manufacturerRecord) {
                if (!params.isNew) {
                    let manufacturerRecord = angular.copy(data.manufacturerRecord);
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = manufacturerRecord;
                    }
                    if (angular.equals(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex] = manufacturerRecord;
                    }
                    this.domain.currentSelectedRecord = manufacturerRecord;
                    this.record = data.manufacturerRecord;
                } else {
                    this.record = data.manufacturerRecord;
                    this.domain.currentManufacturerGridResults.push(angular.copy(this.record));
                    this.domain.originalGridData.push(this.record);
                    this.domain.currentRecordIndex = this.domain.currentManufacturerGridResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex];
                }
                this.timeout(()=>{
                    this.clearDomainFlags();
                }, 0);
            }
        })
    }

    openCountryCodeFindForm() {
        angular.element('#countryCodeQuery').modal('show');
        openCountryCodeFindForm(this);
    }
    
    countryCodeFindFormGridClickOK(data) {
        angular.element('#countryCodeQuery').modal('hide');
        this.record.country = data[0].countryCode;
        this.valueChanged();
    }

    warningModalClickOK(){
        if(this.focusId){
            $('#' + this.focusId).focus();
            this.focusId = null;
        }
    }
}

export default ManufacturerFormViewController;
