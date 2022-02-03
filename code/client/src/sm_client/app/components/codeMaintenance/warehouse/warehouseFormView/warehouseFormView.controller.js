// LINT_TAG A69684330885FC3AA00A08D90F427A982A8ED02B6FEC408F1611EAB91B9DD8D4
'use strict';
import $log from 'hlog';
import WarehouseController from '../warehouse.controller';
import {
    openLocationFindForm
} from '../../../common/locationFindForm/locationFindForm.controller';
class WarehouseFormViewController extends WarehouseController {
    constructor(warehouseFormViewService, dataService, $state, warehouseDomain, $stateParams, $q, $scope, $location, $timeout, warehouseService, messageDialogBoxService) {
        super("warehouseFormView", warehouseFormViewService, dataService, $state, warehouseDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.warehouseFormViewService = warehouseFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.warehouseService = warehouseService;
        this.timeout = $timeout;
        this.currentLocationCodeModel = '';
        let newWarehouseRecord = {
            "businessUnit":         this.userData.businessUnit,
            "costpointLeftpadRisn": false,
            "reqBaanAutomation":    false,
            "autoCompleteReceiver": false
        };
        this.isDELTEKMrp = false;
        this.isOracleMrp = false;
        this.getMrpTypeListoforCurrentBU();

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newWarehouseRecord);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('WAREHOUSE_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_WAREHOUSE_CHANGES', function () {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_WAREHOUSE_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(newWarehouseRecord);
        });

        $scope.$on('DELETE_WAREHOUSE_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('SAVE_WAREHOUSE_CHANGES', (event) => {
            this.saveData();
        });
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
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        if (this.isNullOrEmpty(this.record.warehouse)) {
            this.warningMessage = this.vari[0]["PLEASE_ENTER_A_WAREHOUSE_BEFORE_CONTINUING"];
            angular.element('#warningWarehouseForm').modal('show');
            return;
        }
        let params = {
            "warehouseRecord": {
                ...this.record,
                "warehouse":            this.record.warehouse,
                "location":             this.record.location,
                "country":              this.record.country,
                "reqBaanAutomation":    this.record.reqBaanAutomation ? 'T' : 'F',
                "autoCompleteReceiver": this.record.autoCompleteReceiver ? 'T' : 'F',
                "locationAccept":       this.record.locationAccept,
                "locationReject":       this.record.locationReject,
                "locationMrb":          this.record.locationMrb,
                "locationScrap":        this.record.locationScrap,
                "locationDit":          this.record.locationDit,
                "locationAcceptBin":    this.record.locationAcceptBin,
                "locationRejectBin":    this.record.locationRejectBin,
                "locationMrbBin":       this.record.locationMrbBin,
                "locationScrapBin":     this.record.locationScrapBin,
                "locationDitBin":       this.record.locationDitBin,
                "reasonCdScrap":        this.record.reasonCdScrap,
                "reasonCdReject":       this.record.reasonCdReject,
                "reasonCdDestroy":      this.record.reasonCdDestroy,
                "costpointPrepend":     this.record.costpointPrepend,
                "costpointLeftpadRisn": this.record.costpointLeftpadRisn ? 'T' : 'F',
                "rstatus":              this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew": this.domain.newRecord
        };

        if (this.domain.newRecord) {
            params.warehouseRecord = {
                ...params.warehouseRecord,
                "warehouse": this.record.warehouse
            };
        }

        this.warehouseFormViewService.saveOrUpdateWarehouse(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningWarehouseForm').modal('show');
            } else if (data.warehouseRecord) {
                if (!params.isNew) {
                    let warehouseRecord = angular.copy(data.warehouseRecord);
                    warehouseRecord.reqBaanAutomation = (warehouseRecord.reqBaanAutomation == 'T') ? true : false;
                    warehouseRecord.autoCompleteReceiver = (warehouseRecord.autoCompleteReceiver == 'T') ? true : false;
                    warehouseRecord.costpointLeftpadRisn = (warehouseRecord.costpointLeftpadRisn == 'T') ? true : false;
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = warehouseRecord;
                    }
                    if (angular.equals(this.domain.currentWarehouseGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentWarehouseGridResults[this.domain.currentRecordIndex] = warehouseRecord;
                    }
                    this.domain.currentSelectedRecord = warehouseRecord;
                    this.record = data.warehouseRecord;
                    this.record.reqBaanAutomation = this.record.reqBaanAutomation == 'T';
                    this.record.autoCompleteReceiver = this.record.autoCompleteReceiver == 'T';
                    this.record.costpointLeftpadRisn = this.record.costpointLeftpadRisn == 'T';
                } else {
                    this.record = data.warehouseRecord;
                    this.record.reqBaanAutomation = this.record.reqBaanAutomation == 'T';
                    this.record.autoCompleteReceiver = this.record.autoCompleteReceiver == 'T';
                    this.record.costpointLeftpadRisn = this.record.costpointLeftpadRisn == 'T';
                    this.domain.currentWarehouseGridResults.push(angular.copy(this.record));
                    this.domain.originalGridData.push(angular.copy(this.record));
                    this.domain.currentSelectedRecord = angular.copy(this.record);
                    this.domain.currentRecordIndex = this.domain.currentWarehouseGridResults.length - 1;
                }
                this.clearDomainFlags();
            }
        });
    }

    openLocationFindForm(modelName) {
        this.currentLocationCodeModel = modelName;
        openLocationFindForm(this);
        angular.element('#locationQuery').modal('show');
    }

    locationFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.record[this.currentLocationCodeModel] = selectedRows[0].locateCode;
        }
        angular.element('#locationQuery').modal('hide');
    }

    isReadOnly() {
        let screenIsReadOnly =  this.domain.readOnly;
        if (!screenIsReadOnly && !this.domain.newRecord && this.domain.currentSelectedRecord) {
            screenIsReadOnly = (this.domain.currentSelectedRecord.rstatus === 'I' || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit));
        }
        return screenIsReadOnly;
    }

    getMrpTypeListoforCurrentBU() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getInterFaceProfile(params).then(result => {
            if (result.data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.isDELTEKMrp = result.data.interfaceProfileToBuDTO.find(x => x.mrpType == 'DELTEK') ? true : false;
                this.isOracleMrp = result.data.interfaceProfileToBuDTO.find(x => x.mrpType == 'ORACLE') ? true : false;
            }
        });
    }

    shouldHideItem(groupName) {
        const itemInterfaceTypeMap = {
            "costpointQCInspection": !this.isDELTEKMrp,
            "binLocation":           !this.isOracleMrp,
            "locationCodeDIT":       !this.isOracleMrp,
        };

        return itemInterfaceTypeMap[groupName];
    }
}

export default WarehouseFormViewController;
