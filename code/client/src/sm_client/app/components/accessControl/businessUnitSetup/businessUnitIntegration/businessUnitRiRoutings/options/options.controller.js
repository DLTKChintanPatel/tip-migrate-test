// LINT_TAG FBCBF7C62C92015AED4B267E59D00BCE8BED7DB64BFF86DBD447836945E11634
'use strict';
import businessUnitRiRoutings from '../businessUnitRiRoutings.controller';
import lodash from 'lodash';

const AGENT_OPTION_KEY = 'TRIRoutingsOptions.Data';

class optionsController extends businessUnitRiRoutings {
    constructor(businessUnitRiRoutingsService, dataService, $state, businessUnitRiRoutingsDomain, businessUnitSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('options', dataService, businessUnitRiRoutingsDomain, businessUnitSetupDomain, businessUnitRiRoutingsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitRiRoutingsDomain;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = lodash.cloneDeep(this.domain.agentData);
        this.interfaceAgentOptionsData = {};
        this.interfaceDBType = [ "Oracle", "MSSQL" ];
        this.interfaceProfiles = [] ;
        this.TRIRoutingsOptions = {};

        if (!this.objectIsEmpty(lodash.get(this.domain.agentData, 'agentOptions.riRoutingsOptionsData', {}))) {
            this.interfaceAgentOptionsData = lodash.get(this.domain.agentData, 'agentOptions.riRoutingsOptionsData');
        }
        $scope.$on('CANCEL_RI_ROUTINGS_CHANGES', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.riRoutingsOptionsData', {}));
            this.queryData = lodash.cloneDeep(this.domain.agentData);
        });
        $scope.$on('SAVE_RI_ROUTINGS_CHANGES', () => {
            this.saveScheduleData();
        });
        $scope.$on('INITIALIZE_RI_ROUTINGS_CRON', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.riRoutingsOptionsData', {}));
            this.queryData = lodash.cloneDeep(this.domain.agentData);
        });

        this.activate();
    }

    activate() {
        this.getInterfaceProfile();
        this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.riRoutingsOptionsData', {}));
        this.queryData = this.domain.agentData;
    }

    addInterfaceProfile() {
        this.queryData = {};
        angular.element("#interfaceProfileModal").modal("show");
    }

    listAllowedMRPTypes() {
        var allowedMrpTypes = [];
        console.log(this.mrpTypes);
        var selectedMrps = this.interfaceProfiles.map(x => x.mrpType);
        if (
            selectedMrps.length == 0 ||
            (selectedMrps.length == 1 && selectedMrps[0] == "TIPQA")
        ) {
            allowedMrpTypes = this.mrpTypes;
        } else {
            this.mrpTypes.forEach(x => {
                if (selectedMrps.includes(x)) {
                    allowedMrpTypes.push(x);
                }
            });
            if (!allowedMrpTypes.includes("TIPQA")) {
                allowedMrpTypes.push("TIPQA");
            }
        }
        this.mrpTypes = allowedMrpTypes;
    }

    getInterfaceProfile() {
        this.interfaceProfiles = [] ;
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getInterFaceProfile(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#interfaceProfileWarningModal").modal("show");
            } else {
                this.interfaceProfiles = data.data.interfaceProfileToBuDTO;
                if (this.interfaceProfiles) {
                    this.domain.hasOracleInterfaceProfile = this.interfaceProfiles.filter(row => row.mrpType == "ORACLE").length;
                }
            }
            this.getMrpTypes();
        });
    }

    getMrpTypes() {
        this.dataService.getMrpTypes().then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
            } else {
                this.mrpTypes = data.data.mrpTypes;
            }
            this.listAllowedMRPTypes();
        });
    }

    geMrpVersions() {
        let params = {
            "mrpType": this.queryData.mrpType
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

    testConnection() {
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

    editProfile(query) {
        this.geMrpVersions();
        angular.element("#interfaceProfileModal").modal("show");
    }

    softWarningMessageClickYes() {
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

    saveScheduleData() {
        let agentOptionsJson = {};
        this.TRIRoutingsOptions = angular.copy(this.domain.agentData.agentOptions['TRIRoutingsOption.Data']);
        this.TRIRoutingsOptions.interfaceDBType = this.queryData.interfaceDBType;
        this.TRIRoutingsOptions.dbConnUrl = this.queryData.dbConnUrl;
        this.TRIRoutingsOptions.schemaName = this.queryData.schemaName;
        this.TRIRoutingsOptions.password = this.queryData.schemaPassword;
        agentOptionsJson["TRIRoutingsOptions.Data"] = angular.copy(this.TRIRoutingsOptions);
        let agentOptionsString = JSON.stringify(agentOptionsJson);

        let params = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.userData.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };

        this.dataService.saveAgentsInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#interfaceProfileWarningModal").modal("show");
                } else {
                    // this.recordEdited = false;
                    // this.queryData = angular.copy(data.agentInfo);
                    // this.agentInfoListEmail = angular.copy(data.agentInfo);
                    // this.TEmailOptions = angular.copy(data.agentInfo.agentOptions['TEmailOptions.Data']);
                    // this.OriginalTEmailOptions = angular.copy(data.agentInfo.agentOptions['TEmailOptions.Data']);
                    // this.TEmailOptions.SMTPUseTLS = this.booleanToTF(this.TEmailOptions.SMTPUseTLS);
                    // this.TEmailOptions.SMTPUserAuth = this.booleanToTF(this.TEmailOptions.SMTPUserAuth);
                    angular.element("#interfaceProfileModal").modal("hide");
                    this.getInterfaceProfile();
                }
            });
    }
}

export default optionsController;
