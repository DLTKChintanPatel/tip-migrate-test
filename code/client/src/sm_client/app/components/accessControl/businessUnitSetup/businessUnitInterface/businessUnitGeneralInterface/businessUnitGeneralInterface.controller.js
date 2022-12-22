// LINT_TAG 56A7B60981BCA679BFC37B8BDDFE8CF14D819F2FBE61F96F5951420090BCE00C
'use strict';
import lodash from 'lodash';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';
import { openNotificationTemplateFindForm } from '../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';
import { openSecurityGroupFindForm } from '../../../../common/securityGroupFindForm/securityGroupFindForm.controller';

class businessUnitGeneralInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitGeneralInterfaceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitGeneralInterface', dataService, businessUnitSetupDomain, businessUnitGeneralInterfaceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.interfaceDBType = [ "Oracle", "MSSQL" ];
        this.authModes = [ "Password", "JWT Token" ];
        this.queryData = {};
        this.userData = this.dataService.getUser().getUserData();
        this.interfaceProfiles = [];
        this.srCategoryList = [];
        this.ipTypeCodeList = [];
        this.agentAdministrationInfoList = [];
        this.acPwadmin = {};
        this.isProfileEditable = true;
        this.allowProfileAdd = true;
        this.agentAdministrationUpdated = false;
        this.screenIsViewOnly =
            !this.userData.menuAccessMap.ACtsAcBumInterface487 ||
            this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != "E";
        if (
            !this.domain.currentSelectedRecord ||
            !this.domain.currentSelectedRecord.gsetupSn
        ) {
            this.getGSetup();
        }

        let self = this;

        $scope.$on('RECORD_CHANGED', () => {
            this.activate();
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            self.changeState(event);
        });
        this.loadAllTimeZoneList();
        this.activate();
        this.authTypes = {
            "bearerSamlToken": "BEARER_SAML_TOKEN",
            "basicAuth":       "BASIC_AUTH"
        };
        this.samlProviders = {
            "okta":  "OKTA",
            "azure": "AZURE",
            "other": "OTHER_SAML"
        };
    }

    activate() {
        this.getInterfaceProfile();
        this.getSrCategoryList();
        this.getIpTypeCodeList();
        this.getModuleSetupData();
        this.getCostpointViewVersion();
    }

    listAllowedMRPTypes(editMRP) {
        var allowedMrpTypes = [];
        const mapForMrps = {
            "ORACLE":      "iOracle",
            "DELTEK":      "iDeltek",
            "INFOR":       "iInfor",
            "MANUGISTICS": "iManu",
            "SAP":         "iSAP",
            "D365":        "iD365",
            "TIPQA":       "iGeneric"
        };
        var selectedMrps = this.interfaceProfiles.map(currentMrpTypes => currentMrpTypes.mrpType);
        var canCreateAnyMRP = (selectedMrps.length == 0 || (selectedMrps.length == 1 && selectedMrps[0] == "TIPQA") || (!this.isNullOrEmpty(editMRP) && editMRP != "TIPQA"));
        var canCreateAnyGeneric = (selectedMrps.length == 0 || !selectedMrps.includes("TIPQA") || (!this.isNullOrEmpty(editMRP) && editMRP == "TIPQA"));

        if (canCreateAnyMRP) {
            this.mrpTypes.forEach(currentMRPType => {
                if (currentMRPType != "TIPQA" && this.domain.currentSelectedRecord.licenseInfo[mapForMrps[currentMRPType]]) {
                    allowedMrpTypes.push(currentMRPType);
                }
            });
        }

        if (canCreateAnyGeneric && !allowedMrpTypes.includes("TIPQA") && this.domain.currentSelectedRecord.licenseInfo[mapForMrps["TIPQA"]]) {
            allowedMrpTypes.push("TIPQA");
        }

        this.allowProfileAdd = this.interfaceProfiles.length > 1 ? false : true;

        this.mrpTypes = allowedMrpTypes;
        this.mrpTypes.push("D365");
    }

    getModuleSetupData() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        let self = this;
        this.dataService.getAcPwAdmin(params).then(result => {
            if (result.data.message) {
                this.warningMessage = result.data.message;
                angular.element("#interfaceProfileWarningModal").modal("show");
            } else {
                self.acPwadmin = result.data.acPwadmin ? result.data.acPwadmin : null;
            }
        });
    }

    getInterfaceProfile() {
        this.interfaceProfiles = [];
        let params = {
            "businessUnit": this.domain.currentBuRecord.businessUnit
        };
        this.dataService.getInterFaceProfile(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#interfaceProfileWarningModal").modal("show");
            } else {
                this.interfaceProfiles = data.data.interfaceProfileToBuDTO;
                if (this.domain.currentBuRecord.businessUnit == this.userData.businessUnit) {
                    this.userData.interfaceProfileListForCurrentBU = angular.copy(this.interfaceProfiles);
                }
                if (this.interfaceProfiles) {
                    this.interfaceProfiles = this.interfaceProfiles.map(row => {
                        this.updateTimeZone(row);
                        row.erpProperties = JSON.parse(row.erpPropertiesString);
                        if (row.mrpType === 'SAP' && !row.erpProperties) {
                            row.erpProperties = {
                                "sapNamespace": "/TIP/TIPQADATA_SRV_01"
                            };
                        } else if (row.mrpType === 'D365' && !row.erpProperties) {
                            row.erpProperties = {
                            };
                        }
                        return row;
                    });
                    this.domain.hasOracleInterfaceProfile = this.interfaceProfiles.filter(row => row.mrpType == "ORACLE").length;
                    this.domain.hasDeltekInterfaceProfile = this.interfaceProfiles.filter(row => row.mrpType == "DELTEK").length;
                }
            }
            this.getMrpTypes();
        });
    }

    getMrpTypes(editMRP) {
        this.dataService.getMrpTypes().then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
            } else {
                this.mrpTypes = data.data.mrpTypes;
            }
            this.listAllowedMRPTypes(editMRP);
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
                //this.mrpVersions.push("Finance & Operations");  //TODO-NJP - remove this. It should come from db
                // angular.element("#interfaceProfileModal").modal("hide");
                // angular.element("#interfaceProfileModal").modal("show");
            }
        });
    }

    getGSetup() {
        let params = {};
        this.dataService.getGSetup(params).then(result => {
            if (result.data.message) {
                this.warningMessage = result.data.message;
                angular
                    .element("#globalCompanySetupWarningModal")
                    .modal("show");
            } else {
                if (result.data.gsetupSn) {
                    this.domain.currentSelectedRecord = result.data;
                } else {
                    this.secGrpToSprTypeRelationGridData = [];
                }
                this.domain.currentSelectedRecordOriginal = angular.copy(this.domain.currentSelectedRecord);
            }
        });
    }

    addInterfaceProfile() {
        this.queryData = {};
        this.isProfileEditable = true;
        this.queryData.timeZoneId = this.domain.currentBuRecord.gBusinessUnitExt.timeZoneId;
        this.updateTimeZone(this.queryData);
        this.changeInterfaceConfigurationLabel();
        this.getMrpTypes();
        angular.element("#interfaceProfileModal").modal("show");
    }

    validateSapProfile(data) {
        let errorMessage = "";
        if (!data.dbConnUrl) {
            errorMessage = this.vari[0].PLEASE_ENTER_WEBSERVICE_URL + "<br>";
        }
        if (!data.erpProperties || !data.erpProperties.sapClientId) {
            errorMessage += this.vari[0].PLEASE_ENTER_SAP_CLIENT_ID + "<br>";
        }
        if (!data.erpProperties || !data.erpProperties.sapNamespace) {
            errorMessage += this.vari[0].PLEASE_ENTER_SAP_NAMESPACE;
        }
        return errorMessage;
    }

    validateeD365Profile(data) {
        let errorMessage = "";
        if (!data.dbConnUrl) {
            errorMessage = this.vari[0].ENTER_FNO_URL + "\n";
        }
        if (!data.erpProperties || !data.erpProperties.tenantId) {
            errorMessage += this.vari[0].ENTER_TENANT_ID + "\n";
        }
        if (!data.erpProperties || !data.erpProperties.clientId) {
            errorMessage += this.vari[0].ENTER_APPLICATION_ID + "\n";
        }
        if (!data.erpProperties || !data.erpProperties.clientSecret) {
            errorMessage += this.vari[0].ENTER_CLIENT_SECRET + "\n";
        }
        return errorMessage;
    }

    validateDeltekProfile(data) {
        let errorMessage = "";
        if (!data.dbConnUrl) {
            errorMessage = this.vari[0].PLEASE_ENTER_WEBSERVICE_URL + "<br>";
        }
        if ((!data.erpProperties || !data.erpProperties.sessionTokenRequestUrl) && data.erpProperties.authorizationType == 'bearerSamlToken') {
            errorMessage += this.vari[0].PLEASE_ENTER_SESSION_TOKEN_REQUEST_URL;
        }
        if ((!data.erpProperties || !data.erpProperties.samlTokenRequestUrl) && data.erpProperties.authorizationType == 'bearerSamlToken') {
            errorMessage += this.vari[0].PLEASE_ENTER_SAML_TOKEN_REQUEST_URL;
        }
        if ((!data.erpProperties || !data.erpProperties.redirectUrl) && data.erpProperties.authorizationType == 'bearerSamlToken') {
            errorMessage += this.vari[0].PLEASE_ENTER_SAML_REDIRECT_URL;
        }
        return errorMessage;
    }

    validateInterfaceProfile(params) {
        let errorMessage = null;
        if (!params.timeZoneInfo && params.mrpType !== "TIPQA") {
            errorMessage = "TIME_ZONE_VALIDATION_WARN";
        }
        if (params.mrpType === 'SAP') {
            errorMessage = this.validateSapProfile(params);
        }
        if (params.mrpType === 'D365') {
            errorMessage = this.validateeD365Profile(params);
        }
        if (errorMessage) {
            this.warningMessage = errorMessage;
            angular.element("#interfaceProfileWarningModal").modal("show");
            return false;
        }
        return true;
    }

    softWarningMessageClickYes() {
        let params = angular.copy(this.queryData);
        if (!this.validateInterfaceProfile(params)) {
            return;
        }
        if (params.erpProperties && params.erpProperties.samlProvider == 'other' && params.erpPropertiesString) {
            //Do nothing
        } else if (params.erpProperties) {
            params.erpPropertiesString = JSON.stringify(params.erpProperties);
        }
        if (params.profileName) {
            params.deleteProfile = false;
            params.isCreating = this.isProfileEditable;
            //params.dbConnUrl = 'string';
            params.revisedBy = this.userData.loginId;
            params.dateRevised = new Date();
            params.businessUnit = this.domain.currentBuRecord.businessUnit;
            if (params.mrpType === 'TIPQA') {
                params.dbConnUrl = "N/A";
                params.interfaceDbType = "N/A";
                params.mrpVersion = "N/A";
            } else if (params.mrpType === 'SAP') {
                params.interfaceDbType = "N/A";
            } else if (params.mrpType === 'D365') {
                params.interfaceDbType = "N/A";
            }
            if (params.timeZoneInfo) {
                params.timeZoneId = params.timeZoneInfo.zoneId;
            }
            params.notifiTemplt = this.enums.DEFAULT_ERROR_NOTIFICATION_TEMPLATE_FOR_INTERFACE;
            this.dataService.saveInterFaceProfile(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular
                        .element("#interfaceProfileWarningModal")
                        .modal("show");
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
        let message = this.vari[0].DELETE_INTERFACE_PROFILE_WARN_MSG;
        message = message.replace('%1%', query.profileName);
        let profileToDelete = this.getSelectedInterfaceProfile(query.profileName);
        this.showDeleteWarningMessage(message).then( confirm => {
            if (confirm == 'Yes') {
                let params = {
                    "businessUnit":  query.businessUnit,
                    "profileName":   query.profileName,
                    "deleteProfile": true,
                    ...profileToDelete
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
        });
    }

    getSelectedInterfaceProfile(profileName) {
        return this.interfaceProfiles.find(item => {
            if (item.profileName == profileName) {
                return item;
            }
        });
    }

    showDeleteWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.YESNO);
    }

    editProfile(query) {
        this.queryData = query;
        this.isProfileEditable = false;
        this.changeInterfaceConfigurationLabel(query.mrpType, query.mrpVersion);
        this.geMrpVersions();
        this.getMrpTypes(query.mrpType);
        angular.element("#interfaceProfileModal").modal("show");
    }

    testConnection() {
        if (this.queryData.mrpType == 'SAP') {
            this.testSAPConnection();
        } else if (this.queryData.mrpType == 'D365') {
            this.testD365Connection();
        } else {
            this.testDbConnection();
        }
    }

    testDbConnection() {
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
        angular.element("#securityGroupQuery").modal("show");
        openSecurityGroupFindForm(this);
    }

    securityGroupFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.currentBuRecord.securityGroupDefault =
                selectedRows[0].securityGroup;
            this.dataModified();
        }
        angular.element("#securityGroupQuery").modal("hide");
    }

    getSrCategoryList() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.domain.currentBuRecord.businessUnit
        };
        this.dataService.getSupplierList(params).then(data => {
            if (data.data.srCategoryList) {
                this.srCategoryResults = data.data.srCategoryList;
                this.srCategoryList = [];
                for (var i = 0; i < this.srCategoryResults.length; i++) {
                    this.srCategoryList.push(this.srCategoryResults[i].srCategory);
                }
                this.srCategoryList.sort();
            } else {
                this.srCategoryList = [];
            }
        });
    }

    getIpTypeCodeList() {
        this.dataService.getIPTypeList().then(data => {
            if (data.data.types) {
                this.ipTypeCodeList = [];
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
        this.$state.go("app.configurationinterface.agentlog", {
            "listData":        params,
            "agentData":       null,
            "currentBuRecord": buRecord
        });
    }

    exportDclDml() {
        this.exportDefaultDclDml = "T";
        this.exportOptionalDeletionTracking = "F";
        angular.element("#interfaceSelectOutputModal").modal("show");
    }

    deltekWebServiceConfig() {
        this.deltekWebServiceConfigObject = {
            "WebServiceURL":              "",
            "WSTokenUsername":            "",
            "WSTokenPassword":            "",
            "WSTokenType":                "Password",
            "DeltekSystem":               "",
            "CompanyID":                  "",
            "DefaultPIDForAutoRI":        "",
            "outboundAgents":             [],
            "optionKey":                  "TQAToDeltekOptions.Data",
            "configEdited":               false,
            "handleConfigurationChanged": () => {
                this.deltekWebServiceConfigObject.configEdited = true;
            },
            "cancelChanges": () => {
                this.deltekWebServiceConfigObject.configEdited = false;
                this.generateDeltekWebServiceConfiguration();
            }
        };
        this.getDeltekAgents().then(() => {
            this.generateDeltekWebServiceConfiguration();
        });
        angular.element("#deltekWebServiceConfigModal").modal("show");
    }

    generateDeltekWebServiceConfiguration() {
        if (this.deltekWebServiceConfigObject.outboundAgents.length) {
            const options = this.deltekWebServiceConfigObject.outboundAgents[0]
                .interfaceOptions[this.deltekWebServiceConfigObject.optionKey];
            this.deltekWebServiceConfigObject.WebServiceURL =
                options.WebServiceURL;
            this.deltekWebServiceConfigObject.WSTokenUsername =
                options.WSTokenUsername;
            this.deltekWebServiceConfigObject.WSTokenType =
                options.WSTokenType ? options.WSTokenType : "Password";
            if (options.WSTokenType == 'JWT Token' && options.WSTokenPassword) {
                this.deltekWebServiceConfigObject.WSTokenPassword = window.atob(options.WSTokenPassword);  //decode private key before load
            } else {
                this.deltekWebServiceConfigObject.WSTokenPassword = options.WSTokenPassword;
            }
            this.deltekWebServiceConfigObject.DeltekSystem =
                options.DeltekSystem;
            this.deltekWebServiceConfigObject.CompanyID =
                options.CompanyID;
            this.deltekWebServiceConfigObject.DefaultPIDForAutoRI =
                options.DefaultPIDForAutoRI;
        }
    }

    getDeltekAgents() {
        let params = {
            "serviceType":  "DELTEK",
            "businessUnit": this.domain.currentBuRecord.businessUnit
        };
        return this.dataService
            .getAgentsInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular
                        .element("#interfaceProfileWarningModal")
                        .modal("show");
                } else {
                    this.deltekWebServiceConfigObject.outboundAgents = data.agentInfoList
                        ? data.agentInfoList
                        : [];
                    this.deltekWebServiceConfigObject.outboundAgents = this.deltekWebServiceConfigObject.outboundAgents.filter(agent =>
                        !!agent.interfaceOptions[
                            this.deltekWebServiceConfigObject.optionKey
                        ]);
                }
            });
    }

    saveDeltekWebServiceConfiguration() {
        let paramList = this.deltekWebServiceConfigObject.outboundAgents.map(agent => {
            let agentOptionsString = agent.interfaceOptionsString;
            let agentOptionsJson = JSON.parse(agentOptionsString);
            let agentOption = {};
            agentOption =
                    agentOptionsJson[
                        this.deltekWebServiceConfigObject.optionKey
                    ];
            agentOption.WebServiceURL = this.deltekWebServiceConfigObject.WebServiceURL;
            agentOption.WSTokenUsername = this.deltekWebServiceConfigObject.WSTokenUsername;
            agentOption.WSTokenType = this.deltekWebServiceConfigObject.WSTokenType;
            if (agentOption.WSTokenType == 'JWT Token' && this.deltekWebServiceConfigObject.WSTokenPassword) {
                agentOption.WSTokenPassword = window.btoa(this.deltekWebServiceConfigObject.WSTokenPassword); //encode private key before save
            } else {
                agentOption.WSTokenPassword = this.deltekWebServiceConfigObject.WSTokenPassword;
            }

            agentOption.DeltekSystem = this.deltekWebServiceConfigObject.DeltekSystem;
            agentOption.DefaultPIDForAutoRI = this.deltekWebServiceConfigObject.DefaultPIDForAutoRI;

            return {
                "interfaceOptionsPk":     agent.interfaceOptionsPk,
                "interfaceOptionsString": JSON.stringify(agentOptionsJson)
            };
        });

        let keySet = new Set();
        paramList = paramList.filter(agent => {
            if (keySet.has(agent.interfaceOptionsPk)) {
                return false;
            } else {
                keySet.add(agent.interfaceOptionsPk);
                return true;
            }
        });

        let params = {
            "agentList":    paramList,
            "businessUnit": this.domain.currentBuRecord.businessUnit,
            "serviceType":  "DELTEK"
        };
        return this.dataService
            .updateHostOrganizationForAgents(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular
                        .element("#interfaceProfileWarningModal")
                        .modal("show");
                } else {
                    this.deltekWebServiceConfigObject.outboundAgents = data.agentInfoList
                        ? data.agentInfoList
                        : [];
                    this.deltekWebServiceConfigObject.outboundAgents = this.deltekWebServiceConfigObject.outboundAgents.filter(agent =>
                        !!agent.interfaceOptions[
                            this.deltekWebServiceConfigObject.optionKey
                        ]);
                    this.deltekWebServiceConfigObject.cancelChanges();
                }
            });
    }

    testDeltekWebServiceMethod() {
        this.deltekWebServiceMethodObject.soapMethodRequest = "";
        this.deltekWebServiceMethodObject.soapMethodResponse = "";
        if (this.queryData) {
            let params = {
                "mrpType":         this.queryData.mrpType,
                "businessUnit":    this.queryData.businessUnit,
                "agentType":       "VendorApproval",
                "systemName":      this.deltekWebServiceMethodObject.DeltekSystem, /* "DELTEKCP" */
                "companyId":       this.deltekWebServiceMethodObject.CompanyID,  /* "1" */
                "wsTokenUserName": this.deltekWebServiceMethodObject.WSTokenUsername,
                "wsTokenType":     this.deltekWebServiceMethodObject.WSTokenType,
                "vendorId":        "TESTVENDOR",
                "soapMethodXml":   this.deltekWebServiceMethodObject.soapMethodXml,
            };

            if (params.wsTokenType == 'JWT Token' && this.deltekWebServiceMethodObject.WSTokenPassword) {
                params.wsTokenPassword = window.btoa(this.deltekWebServiceMethodObject.WSTokenPassword); //encode private key before test
            } else {
                params.wsTokenPassword = this.deltekWebServiceMethodObject.WSTokenPassword;
            }

            this.dataService.testSoapMethod(params).then(data => {
                if (data.data) {
                    this.deltekWebServiceMethodObject.soapMethodRequest = data.data.soapMethodRequest;
                    this.deltekWebServiceMethodObject.soapMethodResponse = data.data.soapMethodResponse;
                }

                if (data.data.message === "CONNECTION_SUCCESS_TO_SOAP" ) {
                    this.warningMessage = this.vari[0].CONNECTION_SUCCESS_TO_SOAP;
                    angular.element("#interfaceProfileWarningModal").modal("show");
                } else if (data.data.message === "UNABLE_TO_CONNECT_TO_SOAP") {
                    this.warningMessage = this.vari[0].UNABLE_TO_CONNECT_TO_SOAP;
                    angular.element("#interfaceProfileWarningModal").modal("show");
                } else {
                    this.warningMessage = data.data.message;
                    angular.element("#interfaceProfileWarningModal").modal("hide");
                }
            });
        }
    }

    deltekWebServiceMethod() {
        this.deltekWebServiceMethodObject = {
            "WebServiceURL":      "",
            "WSTokenUsername":    "",
            "WSTokenPassword":    "",
            "WSTokenType":        "Password",
            "DeltekSystem":       "",
            "CompanyID":          "",
            "method":             "test vendor",
            "soapMethodXml":      "",
            "soapMethodRequest":  "",
            "soapMethodResponse": ""
        };
        this.fetchSoapMethodXml().then(() => {
            this.generateDeltekWebServiceMethodRequest();
        });
        angular.element("#deltekWebServiceMethodModal").modal("show");
    }

    fetchSoapMethodXml() {
        return this.dataService
            .fetchSoapMethodXml()
            .then(result => result.data)
            .then(data => {
                if (data.message && data.messageType == "ERROR") {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular
                        .element("#interfaceProfileWarningModal")
                        .modal("show");
                } else {
                    if (data.message && data.messageType == "INFO") {
                        this.deltekWebServiceMethodObject.soapMethodXml = data.message;
                    }
                }
            });
    }

    generateDeltekWebServiceMethodRequest() {
        if (this.deltekWebServiceMethodObject.soapMethodXml.length) {
            this.deltekWebServiceMethodObject.WebServiceURL = this.deltekWebServiceConfigObject.WebServiceURL;
            this.deltekWebServiceMethodObject.WSTokenUsername = this.deltekWebServiceConfigObject.WSTokenUsername;
            this.deltekWebServiceMethodObject.WSTokenPassword = this.deltekWebServiceConfigObject.WSTokenPassword;
            this.deltekWebServiceMethodObject.WSTokenType = this.deltekWebServiceConfigObject.WSTokenType;
            this.deltekWebServiceMethodObject.DeltekSystem = this.deltekWebServiceConfigObject.DeltekSystem;
            this.deltekWebServiceMethodObject.CompanyID = this.deltekWebServiceConfigObject.CompanyID;
        }
    }

    onMrpChange() {
        this.geMrpVersions();
        this.changeInterfaceConfigurationLabel(this.queryData.mrpType, this.queryData.mrpVersion);
        this.setInterfaceProfileDefaultValues(this.queryData.mrpType, this.queryData.mrpVersion);
        this.getCostpointViewVersion();
    }

    onMrpVersionChange() {
        this.changeInterfaceConfigurationLabel(this.queryData.mrpType, this.queryData.mrpVersion);
        this.setInterfaceProfileDefaultValues(this.queryData.mrpType, this.queryData.mrpVersion);
    }

    onAuthTypeChange() {
        this.changeInterfaceConfigurationLabel(this.queryData.mrpType, this.queryData.mrpVersion);
    }

    onSamlProviderChange() {
        this.changeInterfaceConfigurationLabel(this.queryData.mrpType, this.queryData.mrpVersion);
    }

    setInterfaceProfileDefaultValues(mrpType) {
        if (mrpType === 'SAP') {
            this.queryData.erpProperties = {
                'sapNamespace': "/TIP/TIPQADATA_SRV_01"
            };
        }
    }

    changeInterfaceConfigurationLabel(mrpType) {
        if (mrpType === 'SAP') {
            this.usernameLabel = this.vari[0].WEBSERVICE_SECURITY_TOKEN_USERNAME;
            this.passwordLable = this.vari[0].WEBSERVICE_SECURITY_TOKEN_PASSWORD;
            this.connectionLabel = this.vari[0].SAP_WEBSERVICE_URL;
        } if (mrpType === 'D365') {
            this.connectionLabel = this.vari[0].FNO_URL;
        } else {
            this.usernameLabel = this.vari[0].SCHEMA_NAME;
            this.passwordLable = this.vari[0].PASSWORD;
            this.connectionLabel = this.vari[0].CONNECTION_URL;
        }
    }

    testSAPConnection() {
        const params = {
            "webServiceUrl": this.queryData.dbConnUrl,
            "username":      this.queryData.schemaName,
            "password":      this.queryData.schemaPassword,
            "testUrl":       "/sap/bc/ping?sap-client=" + this.queryData.erpProperties.sapClientId
        };

        this.dataService.testRestConnection(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#interfaceProfileWarningModal").modal("show");
            } else {
                angular.element("#interfaceProfileModal").modal("hide");
                this.getInterfaceProfile();
            }
        });
    }

    testD365Connection() {
        const params = {
            "webServiceUrl": this.queryData.dbConnUrl
        };
        params.erpProperties = JSON.stringify(this.queryData.erpProperties);
        this.dataService.testD365RestConnection(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#interfaceProfileWarningModal").modal("show");
            } else {
                angular.element("#interfaceProfileModal").modal("hide");
                this.getInterfaceProfile();
            }
        });
    }

    updateTimeZone(queryData) {
        if (!queryData) {
            return;
        }
        queryData.timeZoneInfo = this.domain.allTimeZoneList.find(timezone => timezone.zoneId === queryData.timeZoneId);
    }

    openNotificationTemplateFindForm(profileName) {
        this.interfaceProfileEdited = this.interfaceProfiles.find(item => {
            if (item.profileName == profileName) {
                return item;
            }
        });
        openNotificationTemplateFindForm(this, "INTERFACE");
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.interfaceProfileEdited.notifiTemplt = template.description;
            let params = {
                ...this.interfaceProfileEdited
            };
            this.dataService.saveInterFaceProfile(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }
    openAgentAdministrationModal(queryData) {
        if (!queryData) {
            return;
        }
        let params = {
            "businessUnit": queryData.businessUnit,
            "serviceType":  queryData.mrpType
        };

        this.dataService.getAgentsAdministrationInfo(params).then(data => {
            if (data.data.agentAdministrationInfoList) {
                this.agentAdministrationInfoList = data.data.agentAdministrationInfoList;
            } else {
                this.agentAdministrationInfoList = [];
            }
            angular.element("#agentAdministrationModal").modal("show");
        });
    }

    saveAgentAdministration() {
        let params = {
            "businessUnit":                this.userData.businessUnit,
            "agentAdministrationInfoList": []
        };
        lodash.forEach(this.agentAdministrationInfoList, (element)=> {
            params.agentAdministrationInfoList.push({
                "agentOptionsPk": element.agentOptionsPk,
                "enableAgent":    element.enableAgent,
                "agentType":      element.agentType,
                "agentStatusPk":  element.agentStatusPk
            });
        });
        this.dataService.saveAgentsAdministrationInfo(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                angular.element("#agentAdministrationModal").modal("hide");
                this.agentAdministrationUpdated = false;
            }
        });
    }

    updateAgentAdministration() {
        this.agentAdministrationUpdated = true;
    }
    cancelAgentAdministration() {
        this.agentAdministrationUpdated = false;
        angular.element("#agentAdministrationModal").modal("hide");
    }

    getCostpointViewVersion() {
        if (this.queryData.mrpType == 'DELTEK') {
            this.dataService.getVersionInfo().then(data => {
                if (data.data.message) {
                    let warningMessage = this.getVariMessage(data.data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.costpointViewVersion = lodash.get(data, "data.costpointViewVersion", null);
                }
            });
        }
    }
}

export default businessUnitGeneralInterfaceController;
