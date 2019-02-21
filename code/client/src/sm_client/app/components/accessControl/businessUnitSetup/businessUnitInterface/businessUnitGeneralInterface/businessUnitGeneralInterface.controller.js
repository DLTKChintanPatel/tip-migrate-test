// LINT_TAG CF95C81273C03EB30EA7FA4F4AF3E222B4C12AE3A2C3F87AE99B370EFD875E7
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig } from '../../../../grid/grid.controller';

class businessUnitGeneralInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitGeneralInterfaceService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitGeneralInterface', dataService, businessUnitSetupDomain, businessUnitGeneralInterfaceService, $state, $stateParams, $q, $scope, $timeout);
        this.transactionType = ["", "Internal", "Supplier"];
        this.interfaceDBType = ["", "Oracle", "MSSQL"];
        this.queryData = {};
        this.userData = this.dataService.getUser().getUserData();
        this.interfaceProfiles = [];
        this.activate();
    }

    activate() {
        this.getInterfaceProfile();
        this.getMrpTypes();
    }

    getInterfaceProfile() {
        this.interfaceProfiles = [];
        let params = {
            businessUnit: this.userData.businessUnit,
        }
        this.dataService.getInterFaceProfile(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#menuItemBuWarningModal").modal("show")
            }
            else {
                this.interfaceProfiles = data.data.interfaceProfileToBuDTO;
            }
        })
    }

    getMrpTypes() {
        this.dataService.getMrpTypes().then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
            }
            else {
                this.mrpTypes = data.data.mrpTypes;
            }
        })
    }

    geMrpVersions() {
        let params = {
            mrpType: this.queryData.mrpType
        };
        this.dataService.geMrpVersions(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
            }
            else {
                this.mrpVersions = data.data.mrpVersions;
                // angular.element("#menuItemBuWarningYesNoModal").modal("hide");
                // angular.element("#menuItemBuWarningYesNoModal").modal("show");
            }
        })
    }

    addInterfaceProfile() {
        this.queryData = {};
        angular.element("#menuItemBuWarningYesNoModal").modal("show");
    }

    softWarningMessageClickYes() {
        let params = angular.copy(this.queryData);
        if (params.profileName) {
            params.deleteProfile = false;
            params.dbConnUrl = 'string';
            params.revisedBy = this.userData.loginId;
            params.dateRevised = new Date();
            params.businessUnit = this.userData.businessUnit;
            this.dataService.saveInterFaceProfile(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#menuItemBuWarningModal").modal("show");
                }
                else {
                    angular.element("#menuItemBuWarningYesNoModal").modal("hide");
                    this.getInterfaceProfile();
                }
            })
        } else {
            this.warningMessage = this.vari[0].PROFILE_NAME;
            angular.element("#menuItemBuWarningModal").modal("show");
        }
    }

    removeQuery(query) {
        let params = {
            'businessUnit': query.businessUnit,
            'profileName': query.profileName,
            'deleteProfile': true,
        }
        this.dataService.deleteInterFaceProfile(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#menuItemBuWarningModal").modal("show")
            }
            else {
                angular.element("#menuItemBuWarningYesNoModal").modal("hide");
                this.getInterfaceProfile();
            }
        })
    }

    editProfile(query) {
        this.queryData = query;
        angular.element("#menuItemBuWarningYesNoModal").modal("show");
    }

    testConnection() {
        const params = {
            "dbConnUrl": "jdbc:oracle:thin:@ora12c:1521:ORA12C",
            "schemaName": "dev_710",
            "schemaPassword": "dev_710"
        };

        this.dataService.testDbConnection(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#menuItemBuWarningModal").modal("show")
            } else {
                angular.element("#menuItemBuWarningYesNoModal").modal("hide");
                this.getInterfaceProfile();
            }
        })
    }

    redirectTo(to, query) {
        let params = query;
        this.$state.go('app.configurationinterface.log', {'listData': params, 'agentData': null});
    }

}

export default businessUnitGeneralInterfaceController;
