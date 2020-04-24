// LINT_TAG 6450E3E28A0D161666A88827F26C7817E5A8A4AF5766DAFA185D4DA9E8C0A2E3
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller';
import { openManufacturerFindForm } from '../../../../../common/manufacturerFindForm/manufacturerFindForm.controller';

class ChDefaultsController extends ChTypeController {
    constructor(chDefaultsService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chDefaults", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chDefaultsService = chDefaultsService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.scope.$on('CH_TYPE_RECORD_CHANGED', function(event, arg) {
            self.domain.setCustomerTypeDetails();
        });
        this.loadSouceCodes();
        this.loadCustomerTypes();
        this.loadEventLocations();
    }

    loadSouceCodes() {
        if (!this.domain.sourceCodes) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.chDefaultsService.getSourceCodeList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.sourceCodes = data.sourceList.map(item => item.sourceCode);
                    this.domain.sourceCodes.push("");
                    this.domain.sourceCodes.sort();
                }
            });
        }
    }

    loadCustomerTypes() {
        if (!this.domain.customerTypesDetails) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.chDefaultsService.getChCustomerTypeList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.customerTypesMap = data.customerTypeList.reduce((acc, item) => Object.assign(acc, { [item.customerTypeDesc]: item }), {});
                    this.domain.customerTypesMapByType = data.customerTypeList.reduce((acc, item) => Object.assign(acc, { [item.customerType]: item }), {});
                    this.domain.customerTypesDetails = data.customerTypeList.map(item => item.customerTypeDesc);
                    this.domain.customerTypesDetails.push("");
                    this.domain.setCustomerTypeDetails();
                    this.domain.customerTypesDetails.sort();
                }
            });
        }
    }

    loadEventLocations() {
        if (!this.domain.eventLocations) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.chDefaultsService.getEventLocationListForCodeMaintenance(params).then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.eventLocations = data.eventLocationList.map(item => item.eventLocation);
                    this.domain.eventLocations.push("");
                    this.domain.eventLocations.sort();
                }
            });
        }
    }

    customerTypesModified() {
        this.domain.currentSelectedRecord.dfltCustomerType = this.domain.customerTypesMap[this.domain.currentSelectedRecord.dfltCustomerTypeDesc].customerType;
        this.dataModified();
    }

    openManufacturerFind() {
        if (!this.domain.isScreenReadOnly) {
            angular.element('#manufacturerQuery').modal('show');
            openManufacturerFindForm(this);
        }
    }

    manufacturerFindFormGridClickOK(rows) {
        angular.element('#manufacturerQuery').modal('hide');
        if (rows.length > 0) {
            this.domain.currentSelectedRecord.dfltManufactureSite = rows[0].manufacturer;
            this.dataModified();
        }
    }
}

export default ChDefaultsController;