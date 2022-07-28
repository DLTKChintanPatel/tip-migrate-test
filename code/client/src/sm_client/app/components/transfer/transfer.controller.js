// LINT_TAG E97846DB1F402BC6B1BE39A223DDE8D882492FD1FC76F6A80C8BD230F60F3563
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import controller from '../../app.controller';
import lodash from 'lodash';
import moment from 'moment';
import { getSFEMenuList } from '../../app.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar';
const REST = new WeakMap();

class TransferController extends ComponentController {
    constructor (dataService, TransferService, ncApprovalsService, $state, $stateParams, $q, $scope, $localStorage, domain, $sessionStorage, $timeout, $element) {
        super('transfer', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.transferService = TransferService;
        this.ncApprovalsService = ncApprovalsService;
        this.domain = domain;
        this.$timeout = $timeout;
        this.ncApprovalsDataCount = [];
        this.chApprovalsDataCount = [];
        this.caApprovalsDataCount = [];
        this.curruntRevision = "";
        this.skillOverrideModuleType = null;
        REST.set(this, dataService);
        this.vari = this.dataService.returnLanguage();
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.initAttachmentBars();
        super.activate();
        //$('#woStatus,#nonconformance,#tc,#ipInspection').removeClass("active");
        this.userData = this.dataService.getUser().getUserData();

        let hasLangObj = this.userData.hasLangObj;
        if (!hasLangObj) {
            let loginIdObj = { "loginId": this.userData.loginId };
            REST.get(this).getLanguagePreferanceFromDB(loginIdObj).then(result =>{
                console.log("PREFERED LANGUAGE", result.data);
                // console.log("LDATA",JSON.parse(resultLang.data.ldata));
                // let tempLData = JSON.parse(result.data.ldata);
                let tempLData = null;
                let langObj = {};
                let mruObj = {};
                if (result.data.langList) {
                    result.data.langList.forEach(language => {
                        if (language.isEnabled == true) {
                            tempLData = { "language": language.langLocale };
                        }
                    });
                }
                if (tempLData == null) {
                    mruObj = {
                        "workorder": [],
                    };
                    langObj = {
                        "language": 'en_US'
                    };
                    tempLData = { "workorder": [], "language": 'en_US' };
                } else {
                    langObj = {
                        "language": tempLData.language
                    };
                }
                REST.get(this).getLanguage(langObj).then(resultLang => {
                    this.language = resultLang.data;
                    REST.get(this).setLanguage(this.language);
                    console.log("usersvc", this.language);
                    this.userData.hasLangObj = true;
                    this.setLanguage();
                });
                console.log("tempLData", tempLData);
                //REST.get(this).setMRUToDataService(tempLData);
            });
        } else {
            this.setLanguage();
        }

        var self = this;

        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("transfer tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout && window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                this.samlUserLogout();
            } else if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.currentUserType = this.userData.restrictSupplier === null ? "INTERNAL" : "SUPPLIER";
        this.scope = $scope;

        this.forcePasswordChange = this.userData.forcePasswordChange;
        $log.info("forcePasswordChange: " + this.forcePasswordChange);
        if ( this.forcePasswordChange === 'T' ) {
            this.openForcePassword();
        } else {
            if ( this.vari ) {
                this.doTransfer();
            } else {
                $scope.$on( 'LANGUAGE_READY', function () {
                    self.vari = self.dataService.returnLanguage();
                    if (!self.vari) {
                        self.initLanguage($timeout);
                    } else {
                        self.doTransfer();
                    }
                } );
            }
        }
    }

    initAttachmentBars() {
        this.skillLevelResultsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.skillLevelResultsAttachSettings );  
        this.errorMessageShow = false;
        this.overrideComments = null;
        this.supervisorAuthenticateSuccess = false;
        this.overConsumptionAuthorizationFromTransactionModal = false;
        this.expirationWarningFromMaterialAllocationLoad = false;
        this.overConsumptionWarningDetail = null;
    }

    doTransfer() {
        $log.info("doTransfer");
        angular.element('#successForce').modal('hide');
        if (window.localStorage.getItem('moduleName')) {
            $log.info("doTransferSSO");
            if (window.localStorage.getItem('groupId')) {
                let params = {
                    "loginid":            localStorage.getItem('loginId'),
                    "samlUser":           localStorage.getItem('ssoapproverlogin'),
                    "businessUnit":       localStorage.getItem('businessUnit'),
                    "userChanged":        localStorage.getItem('userChanged'),
                    "responsibleForAppr": localStorage.getItem("groupId"),
                    "moduleName":         localStorage.getItem("moduleName"),
                    "moduleSn":           localStorage.getItem('moduleSn')
                };
                console.log("before validate approved group");
                this.dataService.validateApprovedGrp(params)
                    .then(data => {
                        if ( data.data.isValid === false) {
                            this.warningMessage = this.vari[0].APPROVAL_UNSUCCESSFUL_ATTEMPT_TO_RE_AUTHO;
                            angular.element( '#reAuthAttempt' ).modal( 'show' );
                        } else {
                            if ( data.data.isValid === true ) {
                                console.log("inside callback before state.go of validate approved group");
                                $log.info('validategroup return values', data);
                                console.log("inside callback after state.go of validate approved group");
                                //alert('Admin as approver');
                                if (window.localStorage.getItem("approvalStatus") == "ACC") {
                                    this.markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + window.localStorage.getItem('groupId') + " ?";
                                } else if (window.localStorage.getItem("approvalStatus") == "REJ") {
                                    this.markAsApprovalMsg = "Do you want to mark as 'Reject' the line assigned to " + window.localStorage.getItem('groupId') + " ?";
                                }

                                angular.element( '#markAsApproval' ).modal( 'show' );
                            }
                        }
                    });
                console.log("after validate approved group");
                return;
            } else {
                if (window.localStorage.getItem("moduleName") && window.localStorage.getItem("moduleName") == "CHANGE_PASSWORD") {
                    if (this.userData.loginId == window.localStorage.getItem('loginIdModify')) {
                        let modifyPassword = {
                            "loginId":                 localStorage.getItem('loginIdModify'),
                            "password":                localStorage.getItem('password'),
                            "newpassword":             localStorage.getItem('newpassword'),
                            "confirmpassword":         localStorage.getItem('confirmpassword'),
                            "chgPwNextLogin":          localStorage.getItem('chgPwNextLogin'),
                            "loginIdToChangePassword": localStorage.getItem('loginIdToChangePassword'),
                            "ssoUser":                 true
                        };
                        this.dataService.changeOtherPassword(modifyPassword).then(result => {
                            let message = result.data.message;
                            console.log(message);
                            if (message == "SUCCESS") {
                                this.warningMessage = this.vari[0].PW_CHANGE_SUCCESS;
                                angular.element('#ssoLoginChangeAcc').modal('show');
                            } else {
                                if (message) {
                                    self.error = self.vari[0][message];
                                }
                                //angular.element('#modifyPassword').modal('hide');
                                angular.element('#pwChangeFailed').modal('show');
                            }
                        });
                    } else {
                        this.warningMessage = this.vari[0].PASSWORD_CHANCE_UNSUCESSFUL_TRY_AGAIN;
                        angular.element( '#reAuthAttempt' ).modal( 'show' );
                    }
                    return;
                } else if (window.localStorage.getItem("moduleName") &&
                    (window.localStorage.getItem("moduleName") == "RI_SUPERVISOR_OVERRIDE" || window.localStorage.getItem("moduleName") == "IP_SUPERVISOR_OVERRIDE" || window.localStorage.getItem("moduleName") == "GT_SUPERVISOR_OVERRIDE")) {
                    console.log("OVERRIDE Module" + window.localStorage.getItem("moduleName"));
                    let params = {
                        "loginId": this.userData.loginId,
                        "validateSuperviseOverride": localStorage.getItem('validateSuperviseOverride'),
                        "ssoUser": true
                    };

                    this.dataService.supervisorAuthenticateForSamlUsers(params).then(data => {
                        if (data.data.message) {
                            this.warningMessage = this.getVariMessage(data.data.message);
                            angular.element('#generalWarnOk').modal('show');
                        } else {
                            console.log("Supervisor Authentication successfull..");
                            if (window.localStorage.getItem("moduleName") == "RI_SUPERVISOR_OVERRIDE") {
                                this.skillOverrideModuleType = "RI";
                            } else if (window.localStorage.getItem("moduleName") == "IP_SUPERVISOR_OVERRIDE") {
                                this.skillOverrideModuleType = "IP";
                            } else if (window.localStorage.getItem("moduleName") == "GT_SUPERVISOR_OVERRIDE") {
                                this.skillOverrideModuleType = "GT";
                            }
                            this.supervisorAuthenticateSuccess = true;
                            angular.element('#supervisorOverride').modal('show');
                        }
                    });
                    return;
                }  else if (window.localStorage.getItem("moduleName") && window.localStorage.getItem("moduleName") == "SFE_SUPERVISOR_OVERRIDE") {
                    console.log ("SFE_SUPERVISOR_OVERRIDE Module");
                        this.overConsumptionAuthorizationFromTransactionModal =  window.localStorage.getItem("overConsumptionAuthorizationFromTransactionModal");
                        this.overConsumptionWarningDetail = window.localStorage.getItem("overConsumptionWarningDetail");
                        console.log ("overConsumptionAuthorizationFromTransactionModal" + this.overConsumptionAuthorizationFromTransactionModal);
                        console.log ("overConsumptionWarningDetail" + this.overConsumptionWarningDetail);
                        let params = {
                            "loginId": this.userData.loginId,
                            "validateSuperviseOverride": localStorage.getItem('validateSuperviseOverride'),
                            "ssoUser": true
                        };

                        this.dataService.supervisorAuthenticateForSamlUsers(params).then(data => {
                            console.log ("Data" + data);
                            if ( data.data.message) {
                                this.warningMessage = this.getVariMessage(data.data.message);
                                console.log(data.data.message);
                                angular.element( '#generalWarnOk' ).modal( 'show' );
                            } else {
                                console.log("Supervisor Authentication successfull..");
                                this.skillOverrideModuleType = "SFE";
                                this.supervisorAuthenticateSuccess = true;
                                angular.element('#supervisorOverride').modal('show');
                            }
                        });
                    return;
                } else if (window.localStorage.getItem("moduleName") && (window.localStorage.getItem("moduleName") == "TCM_TRANSACTION_OUT_SUPERVISOR_OVERRIDE" ||
                    window.localStorage.getItem("moduleName") == "TCM_TRANSACTION_IN_SUPERVISOR_OVERRIDE" ||
                    window.localStorage.getItem("moduleName") == "SFE_MAT_ALLOC_SUPERVISOR_OVERRIDE")) {
                    console.log("Module = " + window.localStorage.getItem("moduleName"));
                    this.expirationWarningFromMaterialAllocationLoad = true;
                    let params = {
                        "loginId": this.userData.loginId,
                        "validateSuperviseOverride": localStorage.getItem('validateSuperviseOverride'),
                        "ssoUser": true
                    };

                    this.dataService.supervisorAuthenticateForSamlUsers(params).then(data => {
                        console.log("Data" + data);
                        if (data.data.message) {
                            this.warningMessage = this.getVariMessage(data.data.message);
                            console.log(data.data.message);
                            angular.element('#generalWarnOk').modal('show');
                        } else {
                            this.supervisorAuthenticateSuccess = true;
                            angular.element('#supervisorOverride').modal('show');
                        }
                    });
                    return;
                } else if (window.localStorage.getItem("moduleName") && window.localStorage.getItem("moduleName") == "TCM_MAT_ALLOC_OVERRIDE") {
                    console.log("Module = " + window.localStorage.getItem("moduleName"));
                        this.overConsumptionAuthorizationFromTransactionModal =  true;
                        let params = {
                            "loginId": this.userData.loginId,
                            "validateSuperviseOverride": localStorage.getItem('validateSuperviseOverride'),
                            "ssoUser": true
                        };

                        this.dataService.supervisorAuthenticateForSamlUsers(params).then(data => {
                            console.log ("Data" + data);
                            if ( data.data.message) {
                                this.warningMessage =  this.getVariMessage(data.data.message);
                                console.log(data.data.message);
                                angular.element( '#generalWarnOk' ).modal( 'show' );
                            } else {
                                this.supervisorAuthenticateSuccess = true;
                                angular.element('#supervisorOverride').modal('show');
                            }
                        });
                    return;
                }
            }
        }
        //}

        let originalUrl = window.location.href;
        //This is for redirecting to nonconformance identification from other app
        if (this.userData.userParameters && this.userData.userParameters.urlParams) {
            //if logged in using saml, need to get url parameters from relayState
            originalUrl = originalUrl.replace("index.spa.html#", "index.spa.html" + this.userData.userParameters.urlParams + "#");
        }
        let url = new URL(originalUrl);
        if ((this.userData.licenseInfo.nc && (this.userData.moduleId != this.enums.MODULE_NAME.SFE))) {
            if (this.userData.menuAccessMap.NCfrmNcProcess65 && url && url.searchParams) {
                let state = url.searchParams.get("state");
                if (state && state.includes("app.nonconformance")) {
                    let module = url.searchParams.get("module");
                    if (module == "TC") {
                        let query = url.searchParams.get("query") ? JSON.parse(url.searchParams.get("query")) : null;
                        if (query) {
                            document.title = "TIPQA - " + this.vari[0].NONCONFORMANCE;
                            let paramsToNC = { "data": { "params": query } } ;
                            this.$state.go(state, paramsToNC, { "inherit": false });
                            return;
                        }
                    } else {
                        let params = {
                            "ncsn": url.searchParams.get("ncsn")
                        };
                        if (state !== "" && params.ncsn !== "") {
                            //url.search = "";
                            //window.location.replace(url.href);

                            //Clear the url-params by setting inherit to false
                            document.title = "TIPQA - " + this.vari[0].NONCONFORMANCE;
                            this.$state.go(state, params, { "inherit": false });
                            return;
                        }
                    }
                }
            }

            if (this.userData.menuAccessMap.RIfrmRIInspect2 && url && url.searchParams) {
                let state = url.searchParams.get("state");
                if (state && state.includes("app.receivinginspection")) {
                    let module = url.searchParams.get("module");
                    if (module == "TC") {
                        let query = url.searchParams.get("query") ? JSON.parse(url.searchParams.get("query")) : null;
                        if (query) {
                            document.title = "TIPQA - " + this.vari[0].RECEIVING_INSPECTION;
                            let paramsToRI = { "data": { "params": query } } ;
                            this.$state.go(state, paramsToRI, { "inherit": false });
                            return;
                        }
                    }
                }
            }

            if (this.userData.menuAccessMap.IPfrmIpInspect4 && url && url.searchParams) {
                let state = url.searchParams.get("state");
                if (state && state.includes("app.ipinspect")) {
                    let module = url.searchParams.get("module");
                    if (module == "TC") {
                        let query = url.searchParams.get("query") ? JSON.parse(url.searchParams.get("query")) : null;
                        if (query) {
                            document.title = "TIPQA - " + this.vari[0].IN_PROCESS_INSPECTION;
                            let paramsToIP = { "data": { "params": query } } ;
                            this.$state.go(state, paramsToIP, { "inherit": false });
                            return;
                        }
                    } else if (state.includes("app.ipinspect.ipinspectlist")) {
                        this.$state.go(state, {}, { "inherit": false });
                        return;
                    }
                }
            }

            if (this.userData.menuAccessMap.IPfrmIpInspect4 && !this.objectIsEmpty(this.userData.userParameters) && !this.userData.userParameters.urlParams) {
                this.$state.go("app.ipinspect.ipinspectlist", {}, { "inherit": false });
                return;
            }

            //This is for redirecting to CA identification from other app
            if (this.userData.menuAccessMap.CAfrmCaProcess1 && url && url.searchParams) {
                let state = url.searchParams.get("state");
                if (state && state.includes("app.correctiveaction")) {
                    let params = {
                        "ncsn": url.searchParams.get("casn")
                    };
                    if (state !== "" && params.casn !== "") {
                        this.$state.go(state, params, { "inherit": false });
                        return;
                    }
                }
            }
            //This is for redirecting to CH identification from other app
            if (this.userData.menuAccessMap.CHfrmChProcess502 && url && url.searchParams) {
                let state = url.searchParams.get("state");
                if (state && state.includes("app.complainthandling")) {
                    let params = {
                        "chsn": url.searchParams.get("chsn")
                    };
                    if (state !== "" && params.chsn !== "") {
                        this.$state.go(state, params, { "inherit": false });
                        return;
                    }
                }
            }
            //This is for redirecting to DM identification from other app
            if (url && url.searchParams) {
                let state = url.searchParams.get("state");
                if (state && state.includes("app.documentmanagement.dmprocess")) {
                    if (this.userData.menuAccessMap.DMfrmDmProcess646) {
                        let params = {
                            "dmsn": url.searchParams.get("dmsn")
                        };
                        if (state !== "" && params.dmsn !== "") {
                            this.$state.go(state, params, { "inherit": false });
                            return;
                        }
                    } else {
                        angular.element('#warningBasicModal').modal('show');
                        this.$state.go('app.dashboard');
                        return;
                    }
                }
            }

            //This is for redirecting to AM identification from other app
            if (this.userData.menuAccessMap.AMfrmAMAudit384 && url && url.searchParams) {
                let state = url.searchParams.get("state");
                if (state && state.includes("app.auditprocess")) {
                    let params = {
                        "amsn": url.searchParams.get("amsn")
                    };
                    if (state !== "" && params.amsn !== "") {
                        this.$state.go(state, params, { "inherit": false });
                        return;
                    }
                }
            }

            //This is for redirecting to APQ identification from other app
            if (this.userData.menuAccessMap.APQfrmApqProcess1075 && url && url.searchParams) {
                let state = url.searchParams.get("state");
                if (state && state.includes("app.advproductquality")) {
                    let params = {
                        "apqsn": url.searchParams.get("apqsn")
                    };
                    if (state !== "" && params.apqsn !== "") {
                        this.$state.go(state, params, { "inherit": false });
                        return;
                    }
                }
            }
        }
        if (this.userData.dmViewerOnly) {
            this.$state.go('app.documentviewer.documentviewerquery');
            return;
        }
        // new tab will not allow params so session storage will be used
        let workFlowTab = angular.copy(this.userData.moduleId);
        if (window.localStorage.getItem("tabWorkFlow") && window.localStorage.getItem("tabWorkFlow") != "") {
            workFlowTab = angular.copy(window.localStorage.getItem("tabWorkFlow"));
            //need to set module id so it loads screens properly
            this.userData.moduleId = angular.copy(workFlowTab);
            window.localStorage.removeItem('tabWorkFlow');
        }
        if ( (this.vari[0].DEMO_ENVIRONMENT == 'TRUE' || workFlowTab != this.enums.MODULE_NAME.SFE) && this.userData.showDashboard ) {
            document.title = "TIPQA";
            this.$state.go('app.dashboard');
            return;
        }
        if ( workFlowTab == this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SFEfrmSfeProcess822 && this.userData.licenseInfo.sfe) {
            document.title = "TIPSFE - " + this.vari[0].SHOP_FLOOR_EXECUTION;
            this.$state.go('app.shopfloorexecution.sfelist');
            return;
        }
        if ( this.userData.licenseInfo.am && workFlowTab != this.enums.MODULE_NAME.SFE && (this.userData.menuAccessMap.AMfrmAMAudit384) ) {
            this.$state.go('app.auditprocess.auditlist');
            return;
        }
        if ( this.userData.licenseInfo.ca && workFlowTab != this.enums.MODULE_NAME.SFE && (this.userData.menuAccessMap.CAfrmCaProcess1) ) {
            this.$state.go('app.correctiveaction.calist');
            return;
        }
        if ( this.userData.licenseInfo.ch && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.CHfrmChProcess502 ) {
            this.$state.go('app.complainthandling.chlist');
            return;
        }
        if ( this.userData.licenseInfo.dm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.DMfrmDmProcess646 ) {
            this.$state.go('app.documentmanagement.dmprocess.dmlist');
            return;
        }
        if ( this.userData.licenseInfo.ip && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.IPfrmIpInspect4 ) {
            this.$state.go('app.ipinspect.ipinspectlist');
            return;
        }
        if ( this.userData.licenseInfo.nc && workFlowTab != this.enums.MODULE_NAME.SFE && (this.userData.menuAccessMap.NCfrmNcProcess65) ) {
            this.$state.go('app.nonconformance.nclist');
            return;
        }
        if ( this.userData.licenseInfo.ri && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.RIfrmRIInspect2 ) {
            this.$state.go('app.receivinginspection.receivinginspectionlist');
            return;
        }
        if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmSupplier3 ) {
            this.$state.go('app.suppliermaster.supplierquery');
            return;
        }
        if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmSRMonthlyLetter35 ) {
            this.$state.go('app.suppliermanagement.letterdistribution');
            return;
        }
        if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && (this.userData.menuAccessMap.SRfrmCalcRating3)) {
            this.$state.go('app.processmonthlyresults.receivingdelivery');
            return;
        }
        if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmRiPoLineItem3) {
            this.$state.go('app.suppliermanagement.purchasingdetail.gridview');
            return;
        }
        if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmSrSupplierRecovery3) {
            this.$state.go('app.suppliermanagement.supplierrecovery');
            return;
        }
        if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmViewMonthly3) {
            this.$state.go('app.suppliermanagement.viewmonthlyresults.suppliergridview');
            return;
        }
        if ( this.userData.licenseInfo.tm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.TMfrmTMClassSchedule571 ) {
            this.$state.go('app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist');
            return;
        }
        if ( this.userData.licenseInfo.tcm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.TCMfrmInventoryMaster998 ) {
            this.$state.go('app.inventorymaster.inventorymasterlist');
            return;
        }
        if ( this.userData.licenseInfo.rsk && this.userData.moduleId != this.enums.MODULE_NAME.RSK && (this.userData.menuAccessMap.RSKfrmRskProcess1114) ) {
            this.$state.go('app.riskmanagement.rsklist');
            return;
        }
        if (workFlowTab == this.enums.MODULE_NAME.SFE) {
            this.getSFELoadURL();
            if (!this.isNullOrEmpty(this.SFELoadURL)) {
                this.$state.go(this.SFELoadURL);
            } else {
                this.$state.go('app.shopfloorexecution.sfelist', { "data": this.vari[0].NOT_AUTHORIZED_ANY_PAGE });
            }
        } else {
            this.$state.go('app.dashboard', { "data": this.vari[0].NOT_AUTHORIZED_ANY_PAGE });
        }
    }

    performOverride() {
        let self = this;
        if (window.localStorage.getItem("moduleName") && window.localStorage.getItem("moduleName") == "SFE_SUPERVISOR_OVERRIDE" && this.skillOverrideModuleType == "SFE" && this.overrideComments) {
           console.log("saving SFE Skill override comments");
            saveAttachmentBars([ this.skillLevelResultsAttachSettings ]).then(() => {
                let params = {
                    "modLinkFrom": localStorage.getItem('modLinkFrom'),
                    "modLinkPk": localStorage.getItem('modLinkPk'),
                    "overrideAttachmentGrp": this.skillLevelResultsAttachSettings.attachmentGrp,
                    "whoApproved": this.userData.loginId,
                    "overriddenFor": localStorage.getItem('overriddenFor'),
                    "businessUnit": this.userData.businessUnit,
                    "comments": this.overrideComments,
                    "module": "G"
                };
                this.dataService.saveSkillOverride(params).then(data => {
                    if (data.data.message) {
                        self.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        angular.element("#generalWarnOk").modal("show");
                    } else {
                            angular.element("#supervisorOverride").modal("hide");
                            this.warningMessage = this.vari[0].AUTHENTICATION_SUCCESSFUL;
                            angular.element('#generalWarnOk').modal('show');
                            this.$timeout(() => {
                                this.clearOverrideLocalStorage();
                            }, 300);
                    }
                });
            });
        } else if ((this.skillOverrideModuleType == "RI" || this.skillOverrideModuleType == "IP" || this.skillOverrideModuleType == "GT") && this.overrideComments) {
            console.log("Perform Override" + this.skillOverrideModuleType);
            saveAttachmentBars([this.skillLevelResultsAttachSettings]).then(() => {
                let params = {
                    "modLinkFrom": localStorage.getItem('modLinkFrom'),
                    "modLinkPk": localStorage.getItem('modLinkPk'),
                    "overrideAttachmentGrp": this.skillLevelResultsAttachSettings.attachmentGrp,
                    "whoApproved": this.userData.loginId,
                    "overriddenFor": localStorage.getItem('overriddenFor'),
                    "businessUnit": this.userData.businessUnit,
                    "comments": this.overrideComments,
                    "module": this.skillOverrideModuleType
                };
                this.dataService.saveSkillOverride(params).then(data => {
                    if (data.data.message) {
                        self.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        angular.element("#generalWarnOk").modal("show");
                    } else {
                        angular.element("#supervisorOverride").modal("hide");
                        this.warningMessage = this.vari[0].AUTHENTICATION_SUCCESSFUL;
                        angular.element('#generalWarnOk').modal('show');
                        this.$timeout(() => {
                            this.clearOverrideLocalStorage();
                        }, 300);
                    }
                });
            });
        }  else if (window.localStorage.getItem("moduleName") == "TCM_TRANSACTION_OUT_SUPERVISOR_OVERRIDE" && this.overrideComments) {
            let inventoryOverrideItemNumbers = window.localStorage.getItem('inventoryOverrideTransactionOutItemNumbers') != null ? JSON.parse(window.localStorage.getItem('inventoryOverrideTransactionOutItemNumbers')) : [];
            let record = {};
            record.inventoryItemNumber = window.localStorage.getItem("inventoryItemNumberTransactionOut");
            record.overrideComments = this.overrideComments;
            record.attachmentGrp = this.skillLevelResultsAttachSettings.attachmentGrp
            inventoryOverrideItemNumbers.push(record);

            window.localStorage.setItem('whoApproved', this.userData.loginId);
            window.localStorage.setItem('inventoryOverrideTransactionOutItemNumbers', JSON.stringify(inventoryOverrideItemNumbers));
            angular.element("#supervisorOverride").modal("hide");
            this.warningMessage = this.vari[0].AUTHENTICATION_SUCCESSFUL;
            angular.element('#generalWarnOk').modal('show');
            this.$timeout(() => {
                this.clearMaterialExpLocalStorage();
            }, 300);
        } else if (window.localStorage.getItem("moduleName") == "TCM_TRANSACTION_IN_SUPERVISOR_OVERRIDE" && this.overrideComments) {
            let inventoryOverrideItemNumbers = window.localStorage.getItem('inventoryOverrideTransactionInItemNumbers') != null ? JSON.parse(window.localStorage.getItem('inventoryOverrideTransactionInItemNumbers')) : [];
            let record = {};
            record.inventoryItemNumber = window.localStorage.getItem("inventoryItemNumberTransactionIn");
            record.overrideComments = this.overrideComments;
            record.attachmentGrp = this.skillLevelResultsAttachSettings.attachmentGrp
            inventoryOverrideItemNumbers.push(record);
            window.localStorage.setItem('whoApproved', this.userData.loginId);
            window.localStorage.setItem('inventoryOverrideTransactionInItemNumbers', JSON.stringify(inventoryOverrideItemNumbers));
            angular.element("#supervisorOverride").modal("hide");
            this.warningMessage = this.vari[0].AUTHENTICATION_SUCCESSFUL;
            angular.element('#generalWarnOk').modal('show');
            this.$timeout(() => {
                this.clearMaterialExpLocalStorage();
            }, 300);
        } else if (window.localStorage.getItem("moduleName") == "TCM_MAT_ALLOC_OVERRIDE" && this.overrideComments) {
            let inventoryOverrideItemNumbers = window.localStorage.getItem('inventoryOverrideTcmMatAllocItemNumbers') != null ? JSON.parse(window.localStorage.getItem('inventoryOverrideTcmMatAllocItemNumbers')) : [];
            let record = {};
            record.inventoryItemNumber = window.localStorage.getItem("inventoryItemNumberTcmMatAlloc");
            console.log("inventoryOverrideItemNumbers" +  record.inventoryItemNumber);
            record.overrideComments = this.overrideComments;
            record.attachmentGrp = this.skillLevelResultsAttachSettings.attachmentGrp
            inventoryOverrideItemNumbers.push(record);
            console.log("inventoryOverrideItemNumbers length" +  inventoryOverrideItemNumbers.length);
            window.localStorage.setItem('inventoryOverrideTcmMatAllocItemNumbers', JSON.stringify(inventoryOverrideItemNumbers));
            window.localStorage.setItem('whoApproved', this.userData.loginId);
            console.log("Localsotage data transfer" + JSON.parse(window.localStorage.getItem('inventoryOverrideTcmMatAllocItemNumbers')));
            angular.element("#supervisorOverride").modal("hide");
            this.warningMessage = this.vari[0].AUTHENTICATION_SUCCESSFUL;
            angular.element('#generalWarnOk').modal('show');
            this.$timeout(() => {
                this.clearMaterialExpLocalStorage();
            }, 300);
        } else if (window.localStorage.getItem("moduleName") == "SFE_MAT_ALLOC_SUPERVISOR_OVERRIDE" && this.overrideComments) {
            let inventoryOverrideItemNumbers = window.localStorage.getItem('sfeMatAllocationItemNumbers') != null ? JSON.parse(window.localStorage.getItem('sfeMatAllocationItemNumbers')) : [];
            let record = {};
            record.inventoryItemNumber = window.localStorage.getItem("inventoryItemNumberSfeMatAlloc");
            record.overrideComments = this.overrideComments;
            record.attachmentGrp = this.skillLevelResultsAttachSettings.attachmentGrp
            inventoryOverrideItemNumbers.push(record);
            window.localStorage.setItem('sfeMatAllocationItemNumbers', JSON.stringify(inventoryOverrideItemNumbers));
            window.localStorage.setItem('whoApproved', this.userData.loginId);
            angular.element("#supervisorOverride").modal("hide");
            this.warningMessage = this.vari[0].AUTHENTICATION_SUCCESSFUL;
            angular.element('#generalWarnOk').modal('show');
            this.$timeout(() => {
                this.clearMaterialExpLocalStorage();
            }, 300);
        } else {
            this.drawRedBorder = true;
            this.authenticateWarningMessage = this.vari[0].SUPPERVISOR_COMMENT_WARNING;
            this.errorMessageShow = true;
        }
    }

    saveResultAttachments (attachmentGrp) {
    }

    cancelClickedFromSkillLevelWarnModal() {
        cancelAttachmentBars([ this.skillLevelResultsAttachSettings ]).then(() => {
            this.$timeout(() => {
                angular.element("#supervisorOverride").modal("hide");
            }, 0);
        });
    }

    reAuthAttemptYes() {
        this.$timeout(() => {
            window.open("../saml/login", '_blank');
            $('#newuserDetectMessage').modal('show');
        }, 2000);
    }

    reAuthAttemptNo() {
        this.$timeout(() => {
            window.close();
        }, 2000);
    }

    openForcePassword() {
        this.loginId = this.userData.loginId;
        this.password = "";
        this.newpassword = "";
        this.confirmpassword = "";
        angular.element('#forceChangeFailed').modal('hide');
        angular.element('#forcePassword').modal('show');
    }

    warningClickOk() {
        angular.element('#warningMessAppr').modal('hide');
    }

    markAsApprove() {
        switch (window.localStorage.getItem("moduleName")) {
            case "NC":
                this.ncUpdateAppr();
                break;
            case "DM":
                this.dmUpdateAppr();
                break;
            case "CA":
                this.caUpdateAppr();
                break;
            case "CH":
                this.chUpdateAppr();
                break;
            default:
                break;
        }
    }

    ncUpdateAppr() {
        let params = {
            "ncsn":           localStorage.getItem('moduleSn'),
            "ncType":         localStorage.getItem('ncType'),
            "businessUnit":   localStorage.getItem('businessUnit'),
            "groupId":        localStorage.getItem('groupId'),
            "ncWhoResp":      localStorage.getItem('loginId'),
            "approvalStatus": localStorage.getItem("approvalStatus"),
            "ncApprPk":       localStorage.getItem("ncApprPk"),
            "revision":       localStorage.getItem('revision'),
            "markNoNaAppr":   localStorage.getItem('markNoNaAppr') != 'null' ? localStorage.getItem('markNoNaAppr') : "",
            "apprGroup":      localStorage.getItem('apprGroup') != 'null' ? localStorage.getItem('apprGroup') : ""

        };
        if (localStorage.getItem('asmntOrder') != 'null') {
            params.asmntOrder = localStorage.getItem('asmntOrder');
        }
        this.dataService.createOrUpdateNcApproval(params)
            .then( data => {
                let message = data.data.message;
                if (message ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element( '#warningMessAppr' ).modal( 'show' );
                } else {
                    if (window.localStorage.getItem("approvalStatus") == "ACC") {
                        this.warningMessage = this.vari[0].APPROVAL_SUCCESSFULLY_APPROVED;
                        //Process to Next state of NC Approval
                        this.ncProcess(true);
                        angular.element( '#approvalSuccessfulModal' ).modal( 'show' );
                    } else {
                        this.warningMessage = this.vari[0].APPROVAL_SUCCESSFULLY_REJECTED;
                        angular.element( '#approvalSuccessfulModal' ).modal( 'show' );
                    }
                    this.$timeout(() => {
                        this.clearLocalStorage();
                    }, 300);
                }
            });
    }

    ncProcess(canAutoProcess) {
        if (canAutoProcess) {
            let approvedList = [];
            let param = {
                "ncsn":         localStorage.getItem('moduleSn'),
                "businessUnit": localStorage.getItem('businessUnit')
            };
            this.dataService.getNCApprovals( param )
                .then( data => {
                    $log.info( 'Received: ', data );
                    data = data.data;
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        this.ncApprovalsDataCount = data.approvalsResponseDTO;
                        this.getCurruntRevision( this.ncApprovalsDataCount );
                        //  this.changeSelection(this.ncApprovalsDataCount);

                        for ( let i = 0; i < this.ncApprovalsDataCount.length; i++ ) {
                            if (this.ncApprovalsDataCount[i].revision == localStorage.getItem('revision')) {
                                approvedList.push( this.ncApprovalsDataCount[i].datetimeAppr );
                            }
                        }
                        let count = 0;
                        for ( let j = 0; j < approvedList.length; j++ ) {
                            if ( approvedList[j] == null ) {
                                count = count + 1;
                            }
                        }
                        if ( count == 0 ) {
                            this.processToNextNcStatus();
                        } else {
                            let params = {
                                "ncsn":          localStorage.getItem('moduleSn'),
                                "goToApprovals": true
                            };
                            this.$state.go("app.nonconformance.ncidentification", params, { "inherit": false });
                            angular.element( '#approvalSuccessfulModal' ).modal( 'hide' );
                        }
                    }
                } );
        }
    }

    processToNextNcStatus () {
        let params = {
            "ncsn":         localStorage.getItem('moduleSn'),
            "businessUnit": localStorage.getItem('businessUnit'),
            "loginId":      localStorage.getItem('loginId')
        };
        this.dataService.getNextStatusAssignTo( params ).then( data => {
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( '#warningMessNcAppr' ).modal( 'show' );
            } else {
                if ( data.approvalGroup && data.approvalGroup.length > 0 ) {
                    this.nextStatusAssignee = data.approvalGroup;
                    if ( this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase() ) {
                        this.ncRecord.ncWhoResp = this.nextStatusAssignee;
                        this.ncProcessToNextStatus();
                    } else {
                        params = {
                            "businessUnit":  this.userData.businessUnit,
                            "approvalGroup": this.nextStatusAssignee
                        };
                        this.dataService.getApprovalData( params )
                            .then( result => {
                                if ( result.message ) {
                                    this.warningMessage = this.vari[0][result.message];
                                    angular.element( '#warningMessNcAppr' ).modal( 'show' );
                                } else {
                                    this.loginIdData = result.loginIdList;
                                    if ( this.loginIdData && this.loginIdData.length > 0 ) {
                                        // this.loginIdGridConfig = this.getLoginIdGridConfig();
                                        this.doProcessToNextStatus = true;
                                        angular.element( '#loginIdModal' ).modal( 'show' );
                                    } else {
                                        this.ncRecord.ncWhoResp = result.approvalGroup;
                                        this.ncProcessToNextStatus();
                                    }
                                }
                            } );
                    }
                } else {
                    this.ncProcessToNextStatus();
                }
            }
        } );
    }

    ncProcessToNextStatus () {
        let params = {
            "ncsn":         localStorage.getItem('moduleSn'),
            "businessUnit": localStorage.getItem('businessUnit'),
            "loginId":      localStorage.getItem('loginId'),
            "ncWhoResp":    localStorage.getItem('loginId')
        };
        this.ncApprovalsService.processToNextNcStatus( params )
            .then( data =>{
                if ( data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    if (data.message == "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                        this.warningMessage = this.vari[0].DISPOSITION_PREVENT_CLOSURE_ON_WCL;
                        angular.element( '#warningMessNcAppr' ).modal( 'show' );
                    } else if (data.message.includes(this.vari[0].A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                        this.warningMessage = data.message;
                        angular.element( '#warningMessNcAppr' ).modal( 'show' );
                    } else {
                        this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                        angular.element( '#warningMessNcAppr' ).modal( 'show' );
                    }
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.warningMessage = this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED;
                        angular.element('#warningMessNcAppr').modal('show');
                    }
                }
            } );
    }

    dmUpdateAppr() {
        let params = {
            "dmApprPk":       localStorage.getItem('dmApprPk'),
            "dmsn":           localStorage.getItem('moduleSn'),
            "docRev":         localStorage.getItem('docRev'),
            "approvedBy":     localStorage.getItem('loginId'),
            "businessUnit":   localStorage.getItem('businessUnit'),
            "presp":          localStorage.getItem('presp'),
            "approvalStatus": localStorage.getItem('approvalStatus'),
            "isNew":          localStorage.getItem('isNew'),
        };
        if (localStorage.getItem('asmntOrder') != 'null') {
            params.asmntOrder = localStorage.getItem('asmntOrder');
        }
        this.dataService.saveOrUpdateDmAppr(params).then(data => {
            data = data.data;
            if ( data.message ) {
                if (this.vari[0][data.message]) {
                    this.warningMessage = this.vari[0][data.message];
                    angular.element( '#warningMessAppr' ).modal( 'show' );
                } else {
                    this.warningMessage = data.message;
                    angular.element( '#warningMessAppr' ).modal( 'show' );
                }
            } else {
                if (window.localStorage.getItem("approvalStatus") == "ACC") {
                    this.warningMessage = this.vari[0].APPROVAL_SUCCESSFULLY_APPROVED;
                    angular.element( '#approvalSuccessfulModal' ).modal( 'show' );
                    this.dmProcess(true);
                } else {
                    this.warningMessage = this.vari[0].APPROVAL_SUCCESSFULLY_REJECTED;
                    angular.element( '#approvalSuccessfulModal' ).modal( 'show' );
                }
                this.$timeout(() => {
                    this.clearDmLocalStorage();
                }, 300);
            }
        });
    }

    dmProcess(canAutoProcess) {
        if (canAutoProcess) {
            let params = {
                'dmsn':         localStorage.getItem('moduleSn'),
                'businessUnit': localStorage.getItem('businessUnit'),
                'dmStatus':     'WA'
            };
            this.dataService.documentProcessToNextStatus(params)
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        let sParams = {
                            "dmsn":          params.dmsn,
                            "goToApprovals": true
                        };
                        angular.element( '#approvalSuccessfulModal' ).modal( 'hide' );
                        this.$state.go("app.documentmanagement.dmprocess.dmevaluation.dmparentdocument", sParams, { "inherit": false });

                        //$log.info('documentprocess return values', data);
                        //this.$timeout(() => {
                        //    window.close();
                        //}, 300);
                    }
                });
        }
    }

    caUpdateAppr() {
        let params = {
            "casn":           localStorage.getItem('moduleSn'),
            "caType":         localStorage.getItem('caType'),
            "businessUnit":   localStorage.getItem('businessUnit'),
            "groupId":        localStorage.getItem('groupId'),
            "caWhoResp":      localStorage.getItem('loginId'),
            "approvalStatus": localStorage.getItem('approvalStatus'),
            "caApprPk":       localStorage.getItem('caApprPk'),
            "revision":       localStorage.getItem('revision'),
            "isInsert":       localStorage.getItem('isInsert'),
        };
        if (localStorage.getItem('asmntOrder') != 'null') {
            params.asmntOrder = localStorage.getItem('asmntOrder');
        }
        this.dataService.createOrUpdateCaApproval( params )
            .then( data => {
                data = data.data;
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    if (this.vari[0][data.message]) {
                        this.warningMessage = this.vari[0][data.message];
                        angular.element( '#warningMessAppr' ).modal( 'show' );
                    } else {
                        this.warningMessage = data.message;
                        angular.element( '#warningMessAppr' ).modal( 'show' );
                    }
                } else {
                    if (window.localStorage.getItem("approvalStatus") == "ACC") {
                        this.warningMessage = this.vari[0].APPROVAL_SUCCESSFULLY_APPROVED;
                        angular.element( '#approvalSuccessfulModal' ).modal( 'show' );
                        //Process to Next state of CA Approval
                        this.caProcess(null, true);
                    } else {
                        this.warningMessage = this.vari[0].APPROVAL_SUCCESSFULLY_REJECTED;
                        angular.element( '#approvalSuccessfulModal' ).modal( 'show' );
                    }

                    this.$timeout(() => {
                        this.clearCaLocalStorage();
                    }, 300);
                }
            } );
    }

    caProcess (reassignTo, canAutoProcess) {
        let approvedList = [];
        if (canAutoProcess) {
            let param = {
                "casn":         localStorage.getItem('moduleSn'),
                "businessUnit": localStorage.getItem('businessUnit'),
            };
            this.dataService.getCAApprovals( param )
                .then( data => {
                    $log.info( 'Received: ', data );
                    data = data.data;
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        this.caApprovalsDataCount = data.approvalsResponseDTO;
                        this.getCurruntRevision( this.caApprovalsDataCount );
                        console.log('size this.caApprovalsDataCount: ', this.caApprovalsDataCount);
                        for ( let i = 0; i < this.caApprovalsDataCount.length; i++ ) {
                            if (this.caApprovalsDataCount[i].revision == localStorage.getItem('revision') ) {
                                approvedList.push( this.caApprovalsDataCount[i].datetimeAppr );
                            }
                        }
                        let count = 0;
                        console.log('size approvedList: ', approvedList);
                        for ( let j = 0; j < approvedList.length; j++ ) {
                            if ( approvedList[j] == null ) {
                                count = count + 1;
                            }
                        }
                        if ( count == 0 ) {
                            this.processToWFL(reassignTo);
                        } else {
                            let params = {
                                "casn":          param.casn,
                                "goToApprovals": true
                            };
                            angular.element( '#approvalSuccessfulModal' ).modal( 'hide' );
                            this.$state.go("app.correctiveaction.caidentification", params, { "inherit": false });
                        }
                    }
                } );
        }
    }

    processToWFL (reassignTo) {
        let params = {
            "nextState":                  'WFL',
            "currentState":               'WA',
            "casn":                       localStorage.getItem('moduleSn'),
            "caType":                     localStorage.getItem('caType'),
            "enableApprovalByLocateCode": false,
            "locateCode":                 "",
            "businessUnit":               localStorage.getItem('businessUnit'),
            "loginId":                    localStorage.getItem('loginId'),
            "isCreateApprovalGroup":      false,
            "isInternalUser":             true,
            "reassignTo":                 reassignTo,
        };
        this.dataService.processCa( params ).then( data => {
            data = data.data;
            $log.info( 'Received: ', data );
            if ( data.message ) {
                if (this.vari[0][data.message]) {
                    this.warningMessage = this.vari[0][data.message];
                    angular.element( '#warningMessCaAppr' ).modal( 'show' );
                } else {
                    this.warningMessage = data.message;
                    angular.element( '#warningMessCaAppr' ).modal( 'show' );
                }
            }
        } );
    }

    chUpdateAppr() {
        let params = {
            "chsn":           localStorage.getItem('moduleSn'),
            "chType":         localStorage.getItem('chType'),
            "businessUnit":   localStorage.getItem('businessUnit'),
            "groupId":        localStorage.getItem('groupId'),
            "chWhoResp":      localStorage.getItem('chWhoResp'),
            "approvalStatus": localStorage.getItem('approvalStatus'),
            "chApprPk":       localStorage.getItem('chApprPk'),
            "revision":       localStorage.getItem('revision'),
            "markNoNaAppr":   localStorage.getItem('markNoNaAppr') != 'null' ? localStorage.getItem('markNoNaAppr') : ""
        };
        if (localStorage.getItem('asmntOrder') != 'null') {
            params.asmntOrder = localStorage.getItem('asmntOrder');
        }
        this.dataService.createOrUpdateChApproval( params )
            .then( data => {
                data = data.data;
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( '#warningMessAppr' ).modal( 'show' );
                } else {
                    if (window.localStorage.getItem("approvalStatus") == "ACC") {
                        this.warningMessage = this.vari[0].APPROVAL_SUCCESSFULLY_APPROVED;
                        angular.element( '#approvalSuccessfulModal' ).modal( 'show' );
                        this.chProcess(true);
                    } else {
                        this.warningMessage = this.vari[0].APPROVAL_SUCCESSFULLY_REJECTED;
                        angular.element( '#approvalSuccessfulModal' ).modal( 'show' );
                    }

                    this.$timeout(() => {
                        this.clearChLocalStorage();
                    }, 300);
                }
            } );
    }

    chProcess ( canAutoProcess ) {
        if (canAutoProcess) {
            let approvedList = [];
            for ( let i = 0; i < this.chApprovalsDataCount.length; i++ ) {
                if (this.chApprovalsDataCount[i].revision == this.chRecord.chRev) {
                    approvedList.push( this.chApprovalsDataCount[i].datetimeAppr );
                }
            }
            let count = 0;
            for ( let j = 0; j < approvedList.length; j++ ) {
                if ( approvedList[j] == null ) {
                    count = count + 1;
                }
            }
            if ( count == 0 && approvedList.length > 0) { //approvedList should have atleast one item
                this.processToNextChStatus();
            } else {
                let params = {
                    "chsn":          localStorage.getItem('moduleSn'),
                    "goToApprovals": true
                };
                angular.element( '#approvalSuccessfulModal' ).modal( 'hide' );
                this.$state.go("app.complainthandling.chidentification", params, { "inherit": false });
            }
        }
    }

    processToNextChStatus () {
        let params = {
            "chsn":         localStorage.getItem('moduleSn'),
            "businessUnit": localStorage.getItem('businessUnit'),
            "loginId":      localStorage.getItem('loginId')
        };
        this.dataService.getNextStatusAssignTo( params ).then( data => {
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( '#warningMessChAppr' ).modal( 'show' );
            } else {
                if ( data.approvalGroup && data.approvalGroup.length > 0 ) {
                    this.nextStatusAssignee = data.approvalGroup;
                    if ( this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase() ) {
                        this.chRecord.chWhoResp = this.nextStatusAssignee;
                        this.processToNextChStatus();
                    } else {
                        params = {
                            "businessUnit":  localStorage.getItem('businessUnit'),
                            "approvalGroup": this.nextStatusAssignee
                        };
                        this.chApprovalsService.getApprovalData( params )
                            .then( result => {
                                if ( result.message ) {
                                    if (self.vari[0][result.message]) {
                                        self.warningMessage = self.vari[0][result.message];
                                    } else {
                                        self.warningMessage = result.message;
                                    }
                                    angular.element( '#warningMessChAppr' ).modal( 'show' );
                                } else {
                                    this.chRecord.chWhoResp = result.approvalGroup;
                                    this.processToNextChStatus();
                                }
                            } );
                    }
                } else {
                    this.processToNextChStatus();
                }
            }
        } );
    }

    // processToNextChStatus () {
    //     let self = this;
    //     let params = {
    //         "chsn":         localStorage.getItem('moduleSn'),
    //         "businessUnit": localStorage.getItem('businessUnit'),
    //         "loginId":      localStorage.getItem('loginId'),
    //         "chWhoResp":    this.chRecord.chWhoResp
    //     };
    //     this.dataService.processToNextChStatus( params )
    //         .then( data =>{
    //             if ( data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
    //                 this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_CH_STATUS;
    //                 angular.element( '#warningMessChAppr' ).modal( 'show' );
    //             } else {
    //                 if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
    //                     this.warningMessage = this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED;
    //                     angular.element('#warningMessChAppr').modal('show');
    //                 }
    //             }
    //         } );
    // }

    getCurruntRevision ( data ) {
        let revisions = [];
        console.log('size data: ', data);
        for ( let i = 0; i < data.length; i++ ) {
            revisions.push( data[i].revision );
        }
        revisions.sort();
        console.log('size revisions: ', revisions);
        let result = revisions[revisions.length - 1];
        this.curruntRevision = result;
    }
    donePassword() {
        angular.element('#successForce').modal('hide');
        angular.element('#forcePassword').modal('hide');
        angular.element('#forceChangeFailed').modal('hide');
        this.$timeout(() => {
            this.doTransfer();
        }, 200);
        //
        // this.doTransfer();
    }

    forceChangePSW() {
        let params = {
            "loginId":         this.userData.loginId, //this.loginId,
            "password":        this.password,
            "newpassword":     this.newpassword,
            "confirmpassword": this.confirmpassword
        };
        let self = this;
        this.dataService.changePassword(params).then(result =>{
            let message = result.data.message;
            console.log(message);
            if (message == "SUCCESS") {
                self.frcPasswordChange = false;
                angular.element('#forcePassword').modal('hide');
                angular.element('#successForce').modal('show');
                angular.element('#forcePassword').modal('hide');
                self.loginId = "";
                self.password = "";
                self.newpassword = "";
                self.confirmpassword = "";
            } else {
                let messageMap = self.vari[0];
                if (message) {
                    self.error = messageMap[message];
                }
                angular.element('#forcePassword').modal('hide');
                angular.element('#forceChangeFailed').modal('show');
            }
        });
    }

    setLanguage() {
        this.vari = this.dataService.returnLanguage();
    }

    // Finding the first accessible shop floor menu item to redirect
    findAndSetSFELoadURL(list) {
        if (list) {
            list.forEach(item => {
                if (!this.isNullOrEmpty(this.SFELoadURL)) {
                    return;
                } else if (item.li) {
                    this.findAndSetSFELoadURL(item.li);
                } else if (item.ul) { // we may not need this
                    this.findAndSetSFELoadURL(item.ul);
                } else if (item.url && item.isVisible) {
                    this.SFELoadURL = item.url;
                }
            });
        }
    }

    clearChLocalStorage() {
        window.localStorage.removeItem('moduleSn');
        window.localStorage.removeItem('chType');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('chWhoResp');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('chApprPk');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('revision');
        window.localStorage.removeItem('markNoNaAppr');
        window.localStorage.removeItem('isInsert');
        window.localStorage.removeItem('moduleName');
    }

    clearNcLocalStorage() {
        window.localStorage.removeItem('moduleSn');
        window.localStorage.removeItem('ncType');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('responsibleForAppr');
        window.localStorage.removeItem('ncApprPk');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('revision');
        window.localStorage.removeItem('markNoNaAppr');
        window.localStorage.removeItem('apprGroup');
        window.localStorage.removeItem('ncNumber');
    }

    clearCaLocalStorage() {
        window.localStorage.removeItem('moduleSn');
        window.localStorage.removeItem('caType');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('caWhoResp');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('caApprPk');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('revision');
        window.localStorage.removeItem('isInsert');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('moduleName');
    }

    clearDmLocalStorage() {
        window.localStorage.removeItem('dmApprPk');
        window.localStorage.removeItem('moduleSn');
        window.localStorage.removeItem('docRev');
        window.localStorage.removeItem('approvedBy');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('presp');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('isNew');
        window.localStorage.removeItem('moduleName');
        window.localStorage.removeItem('groupId');
    }

    clearOverrideLocalStorage() {
        console.log("Clear Local Storage");
        window.localStorage.removeItem('modLinkFrom');
        window.localStorage.removeItem('modLinkPk');
        window.localStorage.removeItem('supervisorLoginId');
        window.localStorage.removeItem('overriddenFor');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('validateSuperviseOverride');
        window.localStorage.removeItem('overConsumptionAuthorizationFromTransactionModal');
        window.localStorage.removeItem('overConsumptionWarningDetail');
        window.localStorage.removeItem('moduleName');
    }

    clearMaterialExpLocalStorage() {
        console.log("Clear MaterialExp Local Storage");
        window.localStorage.removeItem('modLinkFrom');
        window.localStorage.removeItem('supervisorLoginId');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('validateSuperviseOverride');
        window.localStorage.removeItem('moduleName');
    }

    getSFELoadURL() {
        this.SFELoadURL = "";
        let menuList = getSFEMenuList(this);
        menuList.megaMenu.menuItem.forEach(item => {
            if (item.menuName != this.vari[0].SET_UP) {
                this.findAndSetSFELoadURL(item.ul);
                if (!this.isNullOrEmpty(this.SFELoadURL)) {
                    return;
                }
            }
        });
    }
}
export default TransferController;
