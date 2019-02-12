// LINT_TAG B8F636E4ECE2C1C2B269C69D067C633F5BFF36C3550E8387CBF44B09E0768E0
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller'

class ChDefaultsController extends ChTypeController {
    constructor(chDefaultsService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chDefaults", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chDefaultsService = chDefaultsService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.loadSouceCodes();
        this.loadCustomerTypes();
        this.loadEventLocations();

        
    }

    loadSouceCodes() {
        if(!this.domain.sourceCodes) {
            let params = {
                businessUnit: this.userData.businessUnit
            }
            this.chDefaultsService.getSourceCodeList(params).then(data => {
                if(data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.sourceCodes = data.sourceList.map(item => item.sourceCode);
                }
            })
        }
    }

    loadCustomerTypes() {
        if(!this.domain.customerTypes) {
            let params = {
                businessUnit: this.userData.businessUnit
            }
            this.chDefaultsService.getChCustomerTypeList(params).then(data => {
                if(data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.customerTypesMap = data.customerTypeList.reduce((acc, item) => Object.assign(acc, {[item.customerTypeDesc]: item}), {});
                    this.domain.customerTypesDetails = data.customerTypeList.map(item => item.customerTypeDesc);
                }
            })
        }
    }

    loadEventLocations() {
        if(!this.domain.eventLocations) {
            let params = {
                businessUnit: this.userData.businessUnit
            }
            this.chDefaultsService.getEventLocationListForCodeMaintenance(params).then(data => {
                if(data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.eventLocations = data.eventLocationList.map(item => item.eventLocation);
                }
            })
        }
    }

    customerTypesModified() {
        this.domain.currentSelectedRecord.dfltCustomerType = this.domain.customerTypesMap[this.domain.currentSelectedRecord.dfltCustomerTypeDesc].customerType;
        this.dataModified();
    }
}

export default ChDefaultsController;