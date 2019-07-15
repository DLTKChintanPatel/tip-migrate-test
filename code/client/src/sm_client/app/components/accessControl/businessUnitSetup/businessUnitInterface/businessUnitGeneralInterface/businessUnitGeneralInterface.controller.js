// LINT_TAG 3AFE745ABFBE5E570081C09B80902EBBF9FCB5A5481E7032AE5847710A823358
'use strict';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';
import { openSecurityGroupFindForm } from '../../../../common/securityGroupFindForm/securityGroupFindForm.controller';

class businessUnitGeneralInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitGeneralInterfaceService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitGeneralInterface', dataService, businessUnitSetupDomain, businessUnitGeneralInterfaceService, $state, $stateParams, $q, $scope, $timeout);
        this.interfaceDBType = [ "Oracle", "MSSQL" ];
        this.queryData = {};
        this.userData = this.dataService.getUser().getUserData();
        this.interfaceProfiles = [];
        this.srCategoryList = [];
        this.ipTypeCodeList = [];
        this.acPwadmin = {};
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';
        this.activate();
    }

    activate() {
        this.getInterfaceProfile();
        this.getMrpTypes();
        this.getSrCategoryList();
        this.getIpTypeCodeList();
        this.getModuleSetupData();
    }

    getModuleSetupData() {
        let params = {
            "securityGroup": this.userData.securityGroups[0],
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    "AC"
        };

        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            if (result.data) {
                self.acPwadmin = result.data.acPwadmin;
            }
        });
    }

    getInterfaceProfile() {
        this.interfaceProfiles = [];
        let params = {
            'businessUnit': this.userData.businessUnit
        };
        this.dataService.getInterFaceProfile(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#interfaceProfileWarningModal").modal("show");
            } else {
                this.interfaceProfiles = data.data.interfaceProfileToBuDTO;
                if (this.interfaceProfiles) {
                    this.domain.hasOracleInterfaceProfile = this.interfaceProfiles.filter(row => row.mrpType == 'ORACLE').length;
                }
            }
        });
    }

    getMrpTypes() {
        this.dataService.getMrpTypes().then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
            } else {
                this.mrpTypes = data.data.mrpTypes;
            }
        });
    }

    geMrpVersions() {
        let params = {
            'mrpType': this.queryData.mrpType
        };
        this.dataService.geMrpVersions(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
            } else {
                this.mrpVersions = data.data.mrpVersions;
                // angular.element("#interfaceProfileModal").modal("hide");
                // angular.element("#interfaceProfileModal").modal("show");
            }
        });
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
                } else {
                    angular.element("#interfaceProfileModal").modal("hide");
                    this.getInterfaceProfile();
                }
            });
        } else {
            this.warningMessage = this.vari[0].PROFILE_NAME;
            angular.element("#interfaceProfileWarningModal").modal("show");
        }
    }

    removeQuery(query) {
        let params = {
            'businessUnit':  query.businessUnit,
            'profileName':   query.profileName,
            'deleteProfile': true
        };
        this.dataService.deleteInterFaceProfile(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#interfaceProfileWarningModal").modal("show");
            } else {
                angular.element("#interfaceProfileModal").modal("hide");
                this.getInterfaceProfile();
            }
        });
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
            "dbConnUrl":      this.queryData.dbConnUrl,
            "schemaName":     this.queryData.schemaName,
            "schemaPassword": this.queryData.schemaPassword
        };

        this.dataService.testDbConnection(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#interfaceProfileWarningModal").modal("show");
            } else {
                angular.element("#interfaceProfileModal").modal("hide");
                this.getInterfaceProfile();
            }
        });
    }

    openSecurityGroupFindForm() {
        angular.element('#securityGroupQuery').modal('show');
        openSecurityGroupFindForm(this);
    }

    securityGroupFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.currentBuRecord.securityGroupDefault = selectedRows[0].securityGroup;
        }
        angular.element('#securityGroupQuery').modal('hide');
    }

    getSrCategoryList() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getSupplierList(params).then(data => {
            if (data.data.srCategoryList) {
                this.srCategoryResults = [];
                this.srCategoryResults = data.data.srCategoryList;
                for (var i = 0; i < this.srCategoryResults.length; i++) {
                    this.srCategoryList.push(this.srCategoryResults[i].srCategory);
                }
            } else {
                this.srCategoryList = [];
            }
        });
    }

    getIpTypeCodeList() {
        this.dataService.getIPTypeList().then(data => {
            if (data.data.types) {
                this.ipTypeCodeResults = [];
                this.ipTypeCodeResults = data.data.types;
                for (var i = 0; i < this.ipTypeCodeResults.length; i++) {
                    this.ipTypeCodeList.push(this.ipTypeCodeResults[i].typeCode);
                }
            } else {
                this.ipTypeCodeList = [];
            }
        });
    }

    redirectTo(to, query) {
        let params = query;
        let buRecord = this.domain.currentBuRecord;
        this.$state.go('app.configurationinterface.agentlog', {
            'listData':        params,
            'agentData':       null,
            'currentBuRecord': buRecord
        });
    }

    exportDclDml() {
        this.exportDefaultDclDml = "T";
        this.exportOptionalDeletionTracking = "F";
        angular.element("#interfaceSelectOutputModal").modal("show");
    }

    deltekWebServiceConfig() {
        angular.element("#deltekWebServiceConfigModal").modal("show");
    }
}

export default businessUnitGeneralInterfaceController;
