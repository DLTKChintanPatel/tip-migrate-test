import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { AcPwadmin } from "src/sm_client/app/common/dataservice/domain/acPwadmin.model";
import { IpType } from "src/sm_client/app/common/dataservice/domain/ipType.model";
import { AgentAdministrationDTO } from "src/sm_client/app/common/dataservice/dto/agentAdministrationDTO.model";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { AgentsAdministrationRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsAdministrationRequestDTO.model";
import { AgentsAdministrationSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsAdministrationSaveRequestDTO.model";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { D365RestConnectionRequestDTO } from "src/sm_client/app/common/dataservice/dto/d365RestConnectionRequestDTO.model";
import { DbConnectionRequestDTO } from "src/sm_client/app/common/dataservice/dto/dbConnectionRequestDTO.model";
import { InterfaceProfileRequestDTO } from "src/sm_client/app/common/dataservice/dto/interfaceProfileRequestDTO.model";
import { InterfaceProfileToBuDTO } from "src/sm_client/app/common/dataservice/dto/interfaceProfileToBuDTO.model";
import { MrpVersionsRequestDTO } from "src/sm_client/app/common/dataservice/dto/mrpVersionsRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { RestConnectionRequestDTO } from "src/sm_client/app/common/dataservice/dto/restConnectionRequestDTO.model";
import { SoapConnectionRequestDTO } from "src/sm_client/app/common/dataservice/dto/soapConnectionRequestDTO.model";
import { SrCategoryDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryDTO.model";
import { SrCategoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryListRequestDTO.model";
import { TimeZoneInfo } from "src/sm_client/app/common/dataservice/dto/timeZoneInfo.model";
import { UpdateHostOrganizationRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateHostOrganizationRequestDTO.model";
import { NotificationTemplateFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component";
import { SecurityGroupFindFormComponent, SecurityGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/securityGroupFindForm/securityGroupFindForm.component";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";
import { BusinessUnitSetupService } from "../../businessUnitSetup.service";
import { BusinessUnitInterfaceCommonController } from "../businessUnitInterfaceCommon.controller";
import { BusinessUnitGeneralInterfaceService } from "./businessUnitGeneralInterface.service";
import { SaveOrUpdateBusinessUnitRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveOrUpdateBusinessUnitRequestDTO.model";
import { EncryptDecryptService } from "../../../../../sharedTools/encryptdecrypt.service";

@Component({
    selector: 'business-unit-general-interface',
    templateUrl: './businessUnitGeneralInterface.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        SecurityGroupFindFormComponent,
        NotificationTemplateFindFormComponent,
        TipTrueFalseValueDirective
    ],
})
export class BusinessUnitGeneralInterfaceComponent extends  BusinessUnitInterfaceCommonController implements OnInit, OnDestroy {
    
    interfaceProfiles: InterfaceProfileToBuDTOExt[];
    mrpTypes: string[];
    allowProfileAdd: boolean;
    acPwadmin: AcPwadmin;
    queryData: InterfaceProfileToBuDTOExt;
    mrpVersions: string[];
    isProfileEditable: boolean;
    srCategoryResults: SrCategoryDTO[];
    srCategoryList: string[];
    ipTypeCodeList: string[];
    ipTypeCodeResults: IpType[];
    exportDefaultDclDml: string;
    exportOptionalDeletionTracking: string;
    deltekWebServiceConfigObject: DeltekWebServiceConfigObject = {};
    deltekWebServiceMethodObject: DeltekWebServiceMethodObject = {};
    usernameLabel: string;
    passwordLable: string;
    connectionLabel: string;
    interfaceProfileEdited: InterfaceProfileToBuDTOExt;
    agentAdministrationInfoList: AgentAdministrationDTO[];
    agentAdministrationUpdated: boolean;
    costpointViewVersion: string;
    oracleViewVersion: string;
    interfaceDBType: string[];
    authModes: string[];
    screenIsViewOnly: boolean;
    authTypes: {bearerSamlToken: string, basicAuth: string};
    samlProviders: {okta: string, azure: string, other: string};
    encryptDecryptService: EncryptDecryptService;

    securityGroupFindForm = new LazyLoadedChildHelper<SecurityGroupFindFormComponent>();
    @ViewChild(SecurityGroupFindFormComponent) set SecurityGroupFindFormInit(element: SecurityGroupFindFormComponent) {
        this.securityGroupFindForm.componentSetter(element);
    }

    notificationTempFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set notificationTempFindFormInit (element: NotificationTemplateFindFormComponent) {
        this.notificationTempFindForm.componentSetter(element);
    }

    constructor(private businessUnitGeneralInterfaceService: BusinessUnitGeneralInterfaceService, public domain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, businessUnitSetupService: BusinessUnitSetupService, encryptDecryptService : EncryptDecryptService, router: Router) {
        
        super("businessUnitGeneralInterface", domain, tipSharedService, businessUnitSetupService, router);
        this.encryptDecryptService = encryptDecryptService;
    }
    ngOnInit(): void {
        super.onInit();

        this.interfaceDBType = [ "Oracle", "MSSQL" ];
        this.authModes = [ "Password", "JWT Token" ];
        this.queryData = {};
        this.queryData.erpProperties = {};
        this.userData = this.angularDataService.getUser().getUserData();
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

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.activate();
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
    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.getInterfaceProfile();
        this.getSrCategoryList();
        this.getIpTypeCodeList();
        this.getModuleSetupData();
    }

    listAllowedMRPTypes(editMRP?: string) {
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
        var canCreateAnyMRP = (selectedMrps.length == 0 || (selectedMrps.length == 1 && selectedMrps[0] == "TIPQA") || (!isNullOrEmpty(editMRP) && editMRP != "TIPQA"));
        var canCreateAnyGeneric = (selectedMrps.length == 0 || !selectedMrps.includes("TIPQA") || (!isNullOrEmpty(editMRP) && editMRP == "TIPQA"));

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
    }

    getModuleSetupData() {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.businessUnitGeneralInterfaceService.getAcPwAdmin(params).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.acPwadmin = data.acPwadmin ? data.acPwadmin : null;
            }
        });
    }

    getInterfaceProfile() {
        this.interfaceProfiles = [];
        let params: InterfaceProfileRequestDTO = {
            "businessUnit": this.domain.currentBuRecord.businessUnit
        };
        this.businessUnitGeneralInterfaceService.getInterFaceProfile(params).subscribe(data => {
            if (data.message) {
                 let warningMessage = data.message;
                 this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

            } else {
                this.interfaceProfiles = data.interfaceProfileToBuDTO as InterfaceProfileToBuDTOExt[];
                if (this.domain.currentBuRecord.businessUnit == this.userData.businessUnit) {
                    this.userData.interfaceProfileListForCurrentBU = data.interfaceProfileToBuDTO;
                }
                if (this.interfaceProfiles) {
                    this.interfaceProfiles = this.interfaceProfiles.map(row => {
                        this.updateTimeZone(row);
                        console.log("interface profile row ===>>", row);
                        if(!isNullOrEmpty(row.schemaPassword)){
                            row.schemaPassword = this.encryptDecryptService.decrypt("passphrase", row.schemaPassword);
                        }
                        if(!isNullOrEmpty(row.schemaName)){
                            row.schemaName = this.encryptDecryptService.decrypt("passphrase", row.schemaName);
                        }
                        if(!isNullOrEmpty(row.dbConnUrl) && row.dbConnUrl != "N/A"){
                            row.dbConnUrl = this.encryptDecryptService.decrypt("passphrase", row.dbConnUrl);
                        }
                        row.erpProperties = JSON.parse(row.erpPropertiesString);
                        if (row.mrpType === 'SAP' && !row.erpProperties) {
                            row.erpProperties = {
                                "sapNamespace": "/TIP/TIPQADATA_SRV_01",
                                "sapClientId": ""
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

    getMrpTypes(editMRP?: string) {
        this.businessUnitGeneralInterfaceService.getMrpTypes().subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
            } else {
                this.mrpTypes = data.mrpTypes;
            }
            this.listAllowedMRPTypes(editMRP);
        });
    }

    geMrpVersions() {
        let params: MrpVersionsRequestDTO = {
            "mrpType": this.queryData.mrpType
        };
        this.businessUnitGeneralInterfaceService.geMrpVersions(params).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
            } else {
                this.mrpVersions = data.mrpVersions;
              
            }
        });
    }

    getGSetup() {
        let params = {};
        this.businessUnitGeneralInterfaceService.getGSetup(params).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.gsetupSn) {
                    this.domain.currentSelectedRecord = data;
                } 
                this.domain.currentSelectedRecordOriginal = lodash.cloneDeep(this.domain.currentSelectedRecord);
            }
        });
    }

    addInterfaceProfile() {
        this.queryData = {};
        this.queryData.erpProperties = {};
        this.isProfileEditable = true;
        this.queryData.timeZoneId = this.domain.currentBuRecord.gBusinessUnitExt.timeZoneId;
        this.updateTimeZone(this.queryData);
        this.changeInterfaceConfigurationLabel();
        this.getMrpTypes();
        showModal("#interfaceProfileModal");
    }

    validateSapProfile(data) {
        let errorMessage = "";
        if (!data.dbConnUrl) {
            errorMessage = this.lang().PLEASE_ENTER_WEBSERVICE_URL + "<br>";
        }
        if (!data.erpProperties || !data.erpProperties.sapClientId) {
            errorMessage += this.lang().PLEASE_ENTER_SAP_CLIENT_ID + "<br>";
        }
        if (!data.erpProperties || !data.erpProperties.sapNamespace) {
            errorMessage += this.lang().PLEASE_ENTER_SAP_NAMESPACE;
        }
        return errorMessage;
    }

    validateeD365Profile(data) {
        let errorMessage = "";
        if (!data.dbConnUrl) {
            errorMessage = this.lang().ENTER_FNO_URL + "\n";
        }
        if (!data.erpProperties || !data.erpProperties.tenantId) {
            errorMessage += this.lang().ENTER_TENANT_ID + "\n";
        }
        if (!data.erpProperties || !data.erpProperties.clientId) {
            errorMessage += this.lang().ENTER_APPLICATION_ID + "\n";
        }
        if (!data.erpProperties || !data.erpProperties.clientSecret) {
            errorMessage += this.lang().ENTER_CLIENT_SECRET + "\n";
        }
        return errorMessage;
    }

    validateDeltekProfile(data) {
        let errorMessage = "";
        if (!data.dbConnUrl) {
            errorMessage = this.lang().PLEASE_ENTER_WEBSERVICE_URL + "<br>";
        }
        if ((!data.erpProperties || !data.erpProperties.sessionTokenRequestUrl) && data.erpProperties.authorizationType == 'bearerSamlToken') {
            errorMessage += this.lang().PLEASE_ENTER_SESSION_TOKEN_REQUEST_URL;
        }
        if ((!data.erpProperties || !data.erpProperties.samlTokenRequestUrl) && data.erpProperties.authorizationType == 'bearerSamlToken') {
            errorMessage += this.lang().PLEASE_ENTER_SAML_TOKEN_REQUEST_URL;
        }
        if ((!data.erpProperties || !data.erpProperties.redirectUrl) && data.erpProperties.authorizationType == 'bearerSamlToken') {
            errorMessage += this.lang().PLEASE_ENTER_SAML_REDIRECT_URL;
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
             let warningMessage = errorMessage;
             this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

            return false;
        }
        return true;
    }

    softWarnMessageClickYes() {
        let params = lodash.cloneDeep(this.queryData);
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
            if(params.schemaName){
                params.schemaName = this.encryptDecryptService.encrypt("passphrase", params.schemaName);
            }
            if(params.dbConnUrl && params.dbConnUrl != "N/A"){
                params.dbConnUrl = this.encryptDecryptService.encrypt("passphrase", params.dbConnUrl);
            }
            if(params.schemaPassword){
                params.schemaPassword = this.encryptDecryptService.encrypt("passphrase",params.schemaPassword);
            }
            params.notifiTemplt = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DEFAULT_ERROR_NOTIFICATION_TEMPLATE_FOR_INTERFACE;
            this.businessUnitGeneralInterfaceService.saveInterFaceProfile(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    hideModal("#interfaceProfileModal");
                    if (params.mrpType === 'SAP' && params.mrpVersion !== this.enums.SAP_VERSION.S4HANA) {
                        this.showCompletedReceiverDispositionEnableWarning();
                    }
                    this.getInterfaceProfile();
                }
            });
        } else {
             let warningMessage = this.lang().PROFILE_NAME;
             this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

        }
    }

    showCompletedReceiverDispositionEnableWarning() {
        if (this.domain.currentBuRecord.sendOnlyCompletedReceiver == 'F') {
            let warningMessage = this.getVariMessage('SAP_COMPLETED_RECEIVER_DISPOSIOTIONS_PARAMETER_ENABLE_WARNING');
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if(res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateSendOnlyCompletedReceiverParam('T');
                }
            })
        }
    }

    updateSendOnlyCompletedReceiverParam(sendOnlyCompletedReceiver: string) {
        let buObjReq: any = lodash.cloneDeep(this.domain.currentBuRecord);
        let tempReportHeaderImage;
        if (buObjReq.reportHeaderImage) {
            tempReportHeaderImage = lodash.cloneDeep(buObjReq.reportHeaderImage);
            delete buObjReq.reportHeaderImage;
        }

        buObjReq.sendOnlyCompletedReceiver = sendOnlyCompletedReceiver;
        let params: SaveOrUpdateBusinessUnitRequestDTO = {
            "businessUnitObj":      buObjReq,
            "isCreating":           false,
            "isUpdating":           true,
            "isDeleting":           false,
            "strReportHeaderImage": tempReportHeaderImage ? tempReportHeaderImage : null,
            "gtType":               this.domain.newGtType,
            "gtTypeBusUnit":        this.domain.newGtTypeBusUnit
        };

        this.businessUnitSetupService.saveOrUpdateBusinessUnit(params).subscribe(data =>{
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.businessUnitObj) {
                    this.domain.currentBuRecord = data.businessUnitObj;
                    this.domain.currentBuRecord.reportHeaderImage = data.businessUnitResponseObj.reportHeaderImage;
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentBuRecord);
                    this.domain.originalNcType = lodash.cloneDeep(this.domain.currentBuRecord);
                    this.domain.businessUnitList[this.domain.currentRecordIndex] = data.businessUnitObj;
                    if (this.domain.isARootBU(data.businessUnitObj)) {
                        this.domain.updateNavigateListRecord(data.businessUnitObj);
                    }
                }
            }
        });
    }

    removeQuery(query) {
        let message = this.lang().DELETE_INTERFACE_PROFILE_WARN_MSG;
        message = message.replace('%1%', query.profileName);
        let profileToDelete = this.getSelectedInterfaceProfile(query.profileName);
        this.showDeleteWarningMessage(message).then( confirm => {
            if (confirm == 'Yes') {
                let params: InterfaceProfileRequestDTO = {
                    "businessUnit":  query.businessUnit,
                    "profileName":   query.profileName,
                    "deleteProfile": true,
                    ...profileToDelete
                };
                this.businessUnitGeneralInterfaceService.deleteInterFaceProfile(params).subscribe(data => {
                    if (data.message) {
                         let warningMessage = data.message;
                         this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                    } else {
                        hideModal("#interfaceProfileModal");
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
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.YESNO);
    }

    editProfile(query: InterfaceProfileToBuDTOExt) {
        this.queryData = query;
        this.isProfileEditable = false;
        this.changeInterfaceConfigurationLabel(query.mrpType);
        this.geMrpVersions();
        this.getMrpTypes(query.mrpType);
        this.getViewVersions();
        showModal("#interfaceProfileModal");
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

        const params: DbConnectionRequestDTO = {
            "dbConnUrl":      (this.queryData.dbConnUrl && this.queryData.dbConnUrl !== "N/A")
                                ? this.encryptDecryptService.encrypt("passphrase", this.queryData.dbConnUrl)
                                : this.queryData.dbConnUrl,
            "schemaName":     this.queryData.schemaName
                                ? this.encryptDecryptService.encrypt("passphrase", this.queryData.schemaName)
                                : this.queryData.schemaName,
            "schemaPassword": this.queryData.schemaPassword
                                ? this.encryptDecryptService.encrypt("passphrase", this.queryData.schemaPassword)
                                : this.queryData.schemaPassword,
            "dbType":         this.queryData.interfaceDbType
        };

        this.businessUnitGeneralInterfaceService.testDbConnection(params).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

            } else {
                hideModal("#interfaceProfileModal");
                this.getInterfaceProfile();
            }
        });
    }

    openSecurityGroupFindForm() {
      
        this.securityGroupFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    securityGroupFindFormGridClickOK(selectedRows: SecurityGroupFindFormEvent) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.currentBuRecord.securityGroupDefault =
                selectedRows[0].securityGroup;
            this.dataModified();
        }
        
    }

    getSrCategoryList() {
        let params: SrCategoryListRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.domain.currentBuRecord.businessUnit
        };
        this.businessUnitGeneralInterfaceService.getSupplierList(params).subscribe(data => {
            if (data.srCategoryList) {
                this.srCategoryResults = data.srCategoryList;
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
        this.businessUnitGeneralInterfaceService.getIPTypeList().subscribe(data => {
            this.ipTypeCodeList = [''];
            if (data.types) {
                this.ipTypeCodeResults = data.types;
                for (var i = 0; i < this.ipTypeCodeResults.length; i++) {
                    this.ipTypeCodeList.push(this.ipTypeCodeResults[i].typeCode);
                }
            }
        });
    }

    redirectTo(to, query) {
        let params = query;
        let buRecord = this.domain.currentBuRecord;
        this.navigate(['/app/configurationinterface/agentlog'], {
            "listData":        params,
            "agentData":       null,
            "currentBuRecord": buRecord
        });
    }

    exportDclDml() {
        this.exportDefaultDclDml = "T";
        this.exportOptionalDeletionTracking = "F";
        showModal("#interfaceSelectOutputModal");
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
        showModal("#deltekWebServiceConfigModal");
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
        let params: AgentsInfoRequestDTO = {
            "serviceType":  "DELTEK",
            "businessUnit": this.domain.currentBuRecord.businessUnit
        };
        return firstValueFrom(this.businessUnitGeneralInterfaceService
            .getAgentsInfo(params))
            .then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
            let agentOption: any = {};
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

        let params: UpdateHostOrganizationRequestDTO = {
            "agentList":    paramList,
            "businessUnit": this.domain.currentBuRecord.businessUnit,
            "serviceType":  "DELTEK"
        };
        return this.businessUnitGeneralInterfaceService
            .updateHostOrganizationForAgents(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
            let params: SoapConnectionRequestDTO = {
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

            this.businessUnitGeneralInterfaceService.testSoapMethod(params).subscribe(data => {
                if (data) {
                    this.deltekWebServiceMethodObject.soapMethodRequest = data.soapMethodRequest;
                    this.deltekWebServiceMethodObject.soapMethodResponse = data.soapMethodResponse;
                }

                if (data.message === "CONNECTION_SUCCESS_TO_SOAP" ) {
                    let warningMessage = this.lang().CONNECTION_SUCCESS_TO_SOAP;
                     this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                } else if (data.message === "UNABLE_TO_CONNECT_TO_SOAP") {
                    let warningMessage = this.lang().UNABLE_TO_CONNECT_TO_SOAP;
                     this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                } else {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
        showModal("#deltekWebServiceMethodModal");
    }

    fetchSoapMethodXml(): Promise<void> {
        return firstValueFrom(this.businessUnitGeneralInterfaceService
            .fetchSoapMethodXml())
            .then(data => {
                if (data.message && data.messageType == "ERROR") {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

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
        this.changeInterfaceConfigurationLabel(this.queryData.mrpType);
        this.setInterfaceProfileDefaultValues(this.queryData.mrpType);
        this.getViewVersions();
    }

    onMrpVersionChange() {
        this.changeInterfaceConfigurationLabel(this.queryData.mrpType);
        this.setInterfaceProfileDefaultValues(this.queryData.mrpType);
    }

    onAuthTypeChange() {
        this.changeInterfaceConfigurationLabel(this.queryData.mrpType);
    }

    onSamlProviderChange() {
        this.changeInterfaceConfigurationLabel(this.queryData.mrpType);
    }

    setInterfaceProfileDefaultValues(mrpType) {
        if (mrpType === 'SAP') {
            this.queryData.erpProperties = {
                'sapNamespace': "/TIP/TIPQADATA_SRV_01",
                "sapClientId": ""
            };
        }
    }

    changeInterfaceConfigurationLabel(mrpType?: string) {
        if (mrpType === 'SAP') {
            this.usernameLabel = this.lang().WEBSERVICE_SECURITY_TOKEN_USERNAME;
            this.passwordLable = this.lang().WEBSERVICE_SECURITY_TOKEN_PASSWORD;
            this.connectionLabel = this.lang().SAP_WEBSERVICE_URL;
        } if (mrpType === 'D365') {
            this.connectionLabel = this.lang().FNO_URL;
        } else {
            this.usernameLabel = this.lang().SCHEMA_NAME;
            this.passwordLable = this.lang().PASSWORD;
            this.connectionLabel = this.lang().CONNECTION_URL;
        }
    }

    testSAPConnection() {
        const params: RestConnectionRequestDTO = {
            "webServiceUrl": this.queryData.dbConnUrl,
            "username":      this.queryData.schemaName,
            "password":      this.queryData.schemaPassword,
            "testUrl":       "/sap/bc/ping?sap-client=" + this.queryData.erpProperties.sapClientId
        };

        this.businessUnitGeneralInterfaceService.testRestConnection(params).subscribe(data => {
            if (data.message) {
                 let warningMessage = data.message;
                 this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

            } else {
                hideModal("#interfaceProfileModal");
                this.getInterfaceProfile();
            }
        });
    }

    testD365Connection() {
        const params: D365RestConnectionRequestDTO = {
            "webServiceUrl": this.queryData.dbConnUrl
        };
        params.erpProperties = JSON.stringify(this.queryData.erpProperties);
        this.businessUnitGeneralInterfaceService.testD365RestConnection(params).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                 this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

            } else {
                hideModal("#interfaceProfileModal");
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

    openNotificationTemplateFindForm(profileName: string) {
        this.interfaceProfileEdited = this.interfaceProfiles.find(item => {
            if (item.profileName == profileName) {
                return item;
            }
        });

        this.notificationTempFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
        
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.interfaceProfileEdited.notifiTemplt = template.description;
            if(!isNullOrEmpty(this.interfaceProfileEdited.schemaPassword)){
                this.interfaceProfileEdited.schemaPassword = this.encryptDecryptService.encrypt("passphrase",this.interfaceProfileEdited.schemaPassword);
            }
            if(!isNullOrEmpty(this.interfaceProfileEdited.schemaName)){
                this.interfaceProfileEdited.schemaName = this.encryptDecryptService.encrypt("passphrase", this.interfaceProfileEdited.schemaName);
            }
            if(!isNullOrEmpty(this.interfaceProfileEdited.dbConnUrl) && this.interfaceProfileEdited.dbConnUrl != "N/A"){
                this.interfaceProfileEdited.dbConnUrl = this.encryptDecryptService.encrypt("passphrase", this.interfaceProfileEdited.dbConnUrl);
            }
            let params = {
                ...this.interfaceProfileEdited
            };
            this.businessUnitGeneralInterfaceService.saveInterFaceProfile(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }else {
                    this.getInterfaceProfile();
                }
            });
        }
    }
    openAgentAdministrationModal(queryData) {
        if (!queryData) {
            return;
        }
        let params: AgentsAdministrationRequestDTO = {
            "businessUnit": queryData.businessUnit,
            "serviceType":  queryData.mrpType
        };

        this.businessUnitGeneralInterfaceService.getAgentsAdministrationInfo(params).subscribe(data => {
            if (data.agentAdministrationInfoList) {
                this.agentAdministrationInfoList = data.agentAdministrationInfoList;
            } else {
                this.agentAdministrationInfoList = [];
            }
            showModal("#agentAdministrationModal");
        });
    }

    saveAgentAdministration() {
        let params: AgentsAdministrationSaveRequestDTO = {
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
        this.businessUnitGeneralInterfaceService.saveAgentsAdministrationInfo(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                hideModal("#agentAdministrationModal");
                this.agentAdministrationUpdated = false;
            }
        });
    }

    updateAgentAdministration() {
        this.agentAdministrationUpdated = true;
    }
    cancelAgentAdministration() {
        this.agentAdministrationUpdated = false;
        hideModal("#agentAdministrationModal")
    
    }

    getViewVersions() {
        if (this.queryData.mrpType == 'DELTEK' || this.queryData.mrpType == 'ORACLE') {
            this.businessUnitGeneralInterfaceService.getVersionInfo().subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.costpointViewVersion = lodash.get(data, "costpointViewVersion", null);
                    this.oracleViewVersion = lodash.get(data, "oracleViewVersion", null);
                }
            });
        }
    }

    getFilterAgentAdministrationInfoList(type: string ) {

        return this.agentAdministrationInfoList.filter(item => {
            return item.interfaceType.includes(type);
        })
    }

}

export interface InterfaceProfileToBuDTOExt extends Omit<InterfaceProfileToBuDTO , "erpProperties"> {
    erpProperties?:  ErpType 
    deleteProfile?: boolean
    isCreating?: boolean
    timeZoneInfo?: TimeZoneInfo;

}

type ErpType = {
    sapClientId?: string,
    sapNamespace?: string,
    samlProvider?: string
}

type DeltekWebServiceConfigObject = {
    WebServiceURL?:              string;
    WSTokenUsername?:            string,
    WSTokenPassword?:            string,
    WSTokenType?:                string,
    DeltekSystem?:               string,
    CompanyID?:                  string,
    DefaultPIDForAutoRI?:        string,
    outboundAgents?:             AgentInfoDTO[],
    optionKey?:                  string,
    configEdited?:               boolean,
    handleConfigurationChanged?: Function;
    cancelChanges?: Function;
}

type DeltekWebServiceMethodObject = {
    WebServiceURL?: string;
    WSTokenUsername?:           string,
    WSTokenPassword?:            string,
    WSTokenType?:                string,
    DeltekSystem?:               string,
    CompanyID?:                  string,
    method?:                      string,
    soapMethodXml?:               string,
    soapMethodRequest?:           string,
    soapMethodResponse?:          string

}// Missing CommonModule export
