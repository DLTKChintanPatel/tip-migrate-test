// LINT_TAG F937A4785BD20ED06A3938FAD5C0A3BD4B29FE6C856F0DC3FC391A75EC22AC8E
'use strict';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';

class businessUnitGeneralInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitGeneralInterfaceService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitGeneralInterface', dataService, businessUnitSetupDomain, businessUnitGeneralInterfaceService, $state, $stateParams, $q, $scope, $timeout);
        this.interfaceDBType = ["Oracle", "MSSQL"];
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
                angular.element("#interfaceProfileWarningModal").modal("show")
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
                // angular.element("#interfaceProfileModal").modal("hide");
                // angular.element("#interfaceProfileModal").modal("show");
            }
        })
    }

    addInterfaceProfile() {
        this.queryData = {};
        angular.element("#interfaceProfileModal").modal("show");
    }

    softWarningMessageClickYes() {
        let params = angular.copy(this.queryData);
        if (params.profileName) {
            params.deleteProfile = false;
            //params.dbConnUrl = 'string';
            params.revisedBy = this.userData.loginId;
            params.dateRevised = new Date();
            params.businessUnit = this.userData.businessUnit;
            this.dataService.saveInterFaceProfile(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#interfaceProfileWarningModal").modal("show");
                }
                else {
                    angular.element("#interfaceProfileModal").modal("hide");
                    this.getInterfaceProfile();
                }
            })
        } else {
            this.warningMessage = this.vari[0].PROFILE_NAME;
            angular.element("#interfaceProfileWarningModal").modal("show");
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
                angular.element("#interfaceProfileWarningModal").modal("show")
            }
            else {
                angular.element("#interfaceProfileModal").modal("hide");
                this.getInterfaceProfile();
            }
        })
    }

    editProfile(query) {
        this.queryData = query;
        this.geMrpVersions();
        angular.element("#interfaceProfileModal").modal("show");
    }

    testConnection() {
        // const params = {
        //     "dbConnUrl": "jdbc:oracle:thin:@ora12c:1521:ORA12C",
        //     "schemaName": "dev_710",
        //     "schemaPassword": "dev_710"
        // };

        const params = {
            "dbConnUrl": this.queryData.dbConnUrl,
            "schemaName": this.queryData.schemaName,
            "schemaPassword": this.queryData.schemaPassword
        };

        this.dataService.testDbConnection(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#interfaceProfileWarningModal").modal("show");
            } 
            else {
                angular.element("#interfaceProfileModal").modal("hide");
                this.getInterfaceProfile();
            }
            
        });
}

    redirectTo(to, query) {
        let params = query;
        this.$state.go('app.configurationinterface.schedule', {'listData': params, 'agentData': null});
    }

}

export default businessUnitGeneralInterfaceController;
