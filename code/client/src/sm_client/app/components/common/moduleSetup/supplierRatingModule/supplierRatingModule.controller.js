// LINT_TAG E8FE47F4D6A2D7FEC058291BDB8E1C551D0201E010EEA572899EE00AB295A892
'use strict';
var parentScope = {};
var currentScope = {};

import lodash from "lodash";

class SupplierRatingModuleController {
    constructor($stateParams, $state, $q, $scope, dataService, messageDialogBoxService) {
        this.name = 'supplierRatingModule';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        currentScope = this;
                        
        if (this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") {
            this.viewOnlyUser = false;
        } else {
            this.viewOnlyUser = true;
        }
    }

    processDataFromResponse(data) {
        data.srPwadmin.modSpecificMotd = data.srPwadmin.modSpecificMotd == 'T' ? true : false;
        return data;
    }

    processRequestForSave(supplierRating) {
        supplierRating.modSpecificMotd = supplierRating.modSpecificMotd == true ? 'T' : 'F';
        return supplierRating;
    }

    initializeData() {
        this.supplierRating = {};
        let params = {
            securityGroup: parentScope.domain.currentSelectedSecurityGroupRecord.securityGroup,
            businessUnit: this.userData.businessUnit,
            moduleType: parentScope.domain.currentSelectedModule
        }

        let self = this;
        return this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                data.srPwadmin = data.srPwadmin;
                data = this.processDataFromResponse(data);
                self.supplierRating = data.srPwadmin;
            }
        });
    }

    performUpdate() {
        let requestSupplierRating = this.processRequestForSave(lodash.cloneDeep(this.supplierRating));
        let params = {
            srPwadmin: requestSupplierRating
        }

        this.dataService.saveOrUpdateSupplierRatingModule(params).then(result => {
            let data = result.data;
            if (data && data.srPwadmin) {
                angular.element('#supplierRatingModule').modal('hide');
            }
        });
    }
}

export function openSupplierRatingModule(pageScope) {
    parentScope = pageScope;
    currentScope.initializeData().then(()=>{
        angular.element("#supplierRatingModule").modal("show");
    });
}

export default SupplierRatingModuleController;
