'use strict';
import lodash from 'lodash';
import $log from 'hlog';
import { map } from 'rxjs/operators';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from '../baseComponent.controller';
import { NcApprovalsService } from '../nonconformance/ncApprovals/ncApprovals.service';
import { TransferDomain } from './transfer.domain';
import { NcAppr } from 'src/sm_client/app/common/dataservice/domain/ncAppr.model';
import { ChAppr } from 'src/sm_client/app/common/dataservice/domain/chAppr.model';
import { CaAppr } from 'src/sm_client/app/common/dataservice/domain/caAppr.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { hideModal, showModal } from '../../utils/htmlComponentUtils';
import { isNullOrEmpty, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { getSFEMenuList } from '../../app.component';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';
import { ChIdentification } from 'src/sm_client/app/common/dataservice/domain/chIdentification.model';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { INFO_DRILLDOWN_TYPE } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from '../../services/navigation.service';
import { ActivatedRoute, Router } from '@angular/router';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipInfoDrilldownModule } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

@Component({
    selector: 'transfer',
    templateUrl: './transfer.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipInfoDrilldownModule,
        TipAttachmentBarModule,
        TipAttachmentBarComponent
    ]
})
export class TransferComponent extends BaseComponentController implements OnInit, OnDestroy {
	ncApprovalsService: NcApprovalsService;
	ncApprovalsDataCount: NcAppr[];
	chApprovalsDataCount: ChAppr[];
	caApprovalsDataCount: CaAppr[];
	curruntRevision: string;
	skillOverrideModuleType: any;
	skillLevelResultsAttachSettings: TipAttachmentSettings;
	allAttachmentBars: TipAttachmentBarComponent[];
	errorMessageShow: boolean;
	overrideComments: string;
	supervisorAuthenticateSuccess: boolean;
	overConsumptionAuthorizationFromTransactionModal: boolean;
	expirationWarningFromMaterialAllocationLoad: boolean;
	overConsumptionWarningDetail: any;
	currentUserType: string;
	forcePasswordChange: any;
	markAsApprovalMsg: string;
	error: string;
	loginId: string;
	password: string;
	successMessage: string;
	newpassword: string;
	confirmpassword: string;
	drawRedBorder: boolean;
	loginIdData: any;
	authenticateWarningMessage: string;
	ncRecord: Nonconform;
	doProcessToNextStatus: boolean;
	chRecord: ChIdentification;
	nextStatusAssignee: string;
	frcPasswordChange: boolean;
    requirePinCreation: any;
    pinMinLength: number;
    enforcePinComplexity: string;
    pinNumToRemember: number;
    pinCharRangeLabel: string = '';
    pinNoReuseLabel: string = '';
    showPin: boolean = false;
    showConfirmPin: boolean = false;
    pin: string;
    confirmPin: string;
    pinCriteriaError: string;
    pinMatchError: string;
    showPinTooltip: boolean = false;
    forcePinChange: any;
    stateParams: any;
    shouldPreventGeneralWarnOk: boolean = false;
    licenseWarningMessage: String;

	@ViewChild("skillLevelResultsAttachment") skillLevelResultsAttachment: TipAttachmentBarComponent;
	@ViewChild(TipInfoDrilldownComponent) infoDrillDown: TipInfoDrilldownComponent;

    constructor(ncApprovalsService: NcApprovalsService, public navigationService: NavigationService, public domain: TransferDomain, public tipSharedService: TipSharedService, private route: ActivatedRoute, router: Router) {
        super("transfer", tipSharedService.angularDataService, navigationService, domain, tipSharedService, router);
		this.angularDataService = tipSharedService.angularDataService;
		this.userData = this.angularDataService.getUser().getUserData();
		this.domain = domain;
		this.ncApprovalsService = ncApprovalsService;
    }

    ngOnInit(): void {
        super.onInit();
		this.ncApprovalsDataCount = [];
        this.chApprovalsDataCount = [];
        this.caApprovalsDataCount = [];
		this.curruntRevision = "";
        this.skillOverrideModuleType = null;
		this.initAttachmentBars();
        super.activate();
        this.angularDataService.readMRUItems();

        const storedParams = sessionStorage.getItem("overageCountExceededParams");
        sessionStorage.removeItem("overageCountExceededParams");
        const params = JSON.parse(storedParams);
        let overageCountExceededMessage: String = params && params.overageCountExceeded ? params.overageCountExceeded : "";
        let overageDelayInSeconds: number =  params && params.overageDelayInSeconds ? params.overageDelayInSeconds : 0;

        if(!isNullOrEmpty(overageCountExceededMessage)) {
            this.licenseWarningMessage = overageCountExceededMessage;
            if (this.licenseWarningMessage === "User Count Exceeded") {
                this.licenseWarningMessage = this.getVariMessage("LICENSE_COUNT_EXCEEDED_YES_NO");
            }
            showModal('#licenseWarnOk');
            if(overageDelayInSeconds && overageDelayInSeconds > 0) {
                this.shouldPreventGeneralWarnOk = true;
                setTimeout(() => {
                    this.shouldPreventGeneralWarnOk = false;
                },overageDelayInSeconds*1000);
            }
        }

        //mob: A delayed Warning and continue
        // - "License is expired with an Expiration date". Still within 30 days grace period without overageDelay (3 seconds hardcoded, overageDelayInSeconds = 0)
        // - "Overage Count Exceeded" with an overage delay of 3 or more seconds (overageDelayInSeconds >= 3 seconds )
        if ((this.userData && this.userData.message && this.userData.messageType === "INFO") || (this.userData.overageDelayInSeconds > 0)){
                showModal('#licenseVerificationMessage');
                $('#licenseVerificationMessage').find('#body').html(this.userData.message);
                this.shouldPreventGeneralWarnOk = true;
                setTimeout(() => {
                    hideModal('#licenseVerificationMessage');
                    this.shouldPreventGeneralWarnOk =false;
                    this.forceChangePasswordOrDoTransfer();
                }, (this.userData.overageDelayInSeconds > 0 ? this.userData.overageDelayInSeconds * 1000 : 3000));
        }

		let hasLangObj = this.angularDataService.getUser() ?  this.angularDataService.getUser().getUserData().hasLangObj : false;
		if (!hasLangObj || (!this.angularDataService.getUser() && !this.hasLanguageLoadedForUnAuthenticated)) {
			let loginId = this.angularDataService.getUser() ? this.angularDataService.getUser().getUserData().loginId : null;
			let loginIdObj = { "loginId": loginId, "authenticated": !!this.angularDataService.getUser() };
			this.angularDataService.getLanguagePreferanceFromDB(loginIdObj)
				.pipe(map(response => response.body))
				.subscribe(result => {
					let tempLData = null;
					let availablelanguages = result.langList;
					let selectedLanguage = null;
					for (var i = 0; i < result.langList.length; i++) {
						if (result.langList[i].isEnabled == true) {
							selectedLanguage = result.langList[i].langLocale;
						}
					}
					if (!selectedLanguage) {
						selectedLanguage = 'en_US';
					}
					let langObj = {
						"language": selectedLanguage
					};
					this.locale = selectedLanguage;
					tempLData = { "workorder": [], "language": selectedLanguage };
					this.angularDataService.getLanguage(langObj)
						.pipe(map(response => response.body))
						.subscribe(resultLang => {
							this.language = resultLang;
							this.angularDataService.setLanguage(this.language); //alert("usersvc",this.language);
							if (this.angularDataService.getUser()) {
								this.angularDataService.getUser().getUserData().hasLangObj = true;
							} else {
								this.hasLanguageLoadedForUnAuthenticated = true;
							}
							this.waitForLanguage(1);
					});
			});
		}

		

		this.currentUserType = this.userData.restrictSupplier === null ? "INTERNAL" : "SUPPLIER";

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'FORCE_PASSWORD_CHANGE_DONE', () => {
            this.afterForcePwDone();
        });
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'FORCE_PIN_CHANGE_DONE', () => {
            this.afterForcePinDone();
        });

        if(!this.shouldPreventGeneralWarnOk) {
            this.forceChangePasswordOrDoTransfer();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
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
		hideModal('#successForce');
        if (window.localStorage.getItem('moduleName')) {
            $log.info("doTransferSSO");
            if (window.localStorage.getItem('groupId')) {
                let params: any = {
                    "loginid":            localStorage.getItem('loginId'),
                    "samlUser":           localStorage.getItem('ssoapproverlogin'),
                    "businessUnit":       localStorage.getItem('businessUnit'),
                    "userChanged":        localStorage.getItem('userChanged'),
                    "responsibleForAppr": localStorage.getItem("groupId"),
                    "moduleName":         localStorage.getItem("moduleName"),
                    "moduleSn":           localStorage.getItem('moduleSn')
                };
                console.log("before validate approved group");
                this.angularDataService.validateApprovedGrp(params)
					.pipe(map(response => response.body))
                    .subscribe(data => {
                        if ( data.isValid === false) {
                            this.warningMessage = this.lang().APPROVAL_UNSUCCESSFUL_ATTEMPT_TO_RE_AUTHO;
							showModal('#reAuthAttempt');
                        } else {
                            if ( data.isValid === true ) {
                                console.log("inside callback before state.go of validate approved group");
                                $log.info('validategroup return values', data);
                                console.log("inside callback after state.go of validate approved group");
                                //alert('Admin as approver');
                                if (window.localStorage.getItem("approvalStatus") == "ACC") {
                                    this.markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + window.localStorage.getItem('groupId') + " ?";
                                } else if (window.localStorage.getItem("approvalStatus") == "REJ") {
                                    this.markAsApprovalMsg = "Do you want to mark as 'Reject' the line assigned to " + window.localStorage.getItem('groupId') + " ?";
                                }
								showModal('#markAsApproval');
                            }
                        }
                    });
                console.log("after validate approved group");
                return;
            } else {
                if (window.localStorage.getItem("moduleName") && window.localStorage.getItem("moduleName") == "CHANGE_PASSWORD") {
                    if (this.userData.loginId == window.localStorage.getItem('loginIdModify')) {
                        let modifyPassword: any = {
                            "password":                localStorage.getItem('password'),
                            "newpassword":             localStorage.getItem('newpassword'),
                            "confirmpassword":         localStorage.getItem('confirmpassword'),
                            "chgPwNextLogin":          localStorage.getItem('chgPwNextLogin'),
                            "loginIdToChangePassword": localStorage.getItem('loginIdToChangePassword'),
                            "ssoUser":                 true
                        };
                        this.angularDataService.changeOtherPassword(modifyPassword).subscribe(result => {
                            let message = result.message;
                            console.log(message);
                            // Users are getting into a loop of Password change successful or failed every login
                            window.localStorage.removeItem('moduleName');
                            if (message == "SUCCESS") {
                                this.warningMessage = this.lang().PW_CHANGE_SUCCESS;
								showModal('#ssoLoginChangeAcc');
                            } else {
                                if (message) {
                                    this.error = this.lang()[message];
                                }
                                //angular.element('#modifyPassword').modal('hide');
								showModal('#pwChangeFailed');
                            }
                        });
                    } else {
                        this.warningMessage = this.lang().PASSWORD_CHANCE_UNSUCESSFUL_TRY_AGAIN;
						showModal('#reAuthAttempt');
                    }
                    return;
                } else if (window.localStorage.getItem("moduleName") &&
                    (window.localStorage.getItem("moduleName") == "RI_SUPERVISOR_OVERRIDE" || window.localStorage.getItem("moduleName") == "IP_SUPERVISOR_OVERRIDE" || window.localStorage.getItem("moduleName") == "GT_SUPERVISOR_OVERRIDE")) {
                    console.log("OVERRIDE Module" + window.localStorage.getItem("moduleName"));
                    let params: any = {
                        "loginId":                   this.userData.loginId,
                        "validateSuperviseOverride": localStorage.getItem('validateSuperviseOverride'),
                        "ssoUser":                   true
                    };

                    this.angularDataService.supervisorAuthenticateForSamlUsers(params).subscribe(data => {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
							showModal('#generalWarnOk');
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
							showModal('#supervisorOverride');
                        }
                    });
                    return;
                }  else if (window.localStorage.getItem("moduleName") && window.localStorage.getItem("moduleName") == "SFE_SUPERVISOR_OVERRIDE") {
                    console.log ("SFE_SUPERVISOR_OVERRIDE Module");
                    // this.overConsumptionAuthorizationFromTransactionModal =  window.localStorage.getItem("overConsumptionAuthorizationFromTransactionModal");
                    // this.overConsumptionWarningDetail = window.localStorage.getItem("overConsumptionWarningDetail");
                    this.overConsumptionAuthorizationFromTransactionModal = false;
                    this.expirationWarningFromMaterialAllocationLoad = false;
                    let params: any = {
                        "loginId":                   this.userData.loginId,
                        "validateSuperviseOverride": localStorage.getItem('validateSuperviseOverride'),
                        "ssoUser":                   true
                    };

                    this.angularDataService.supervisorAuthenticateForSamlUsers(params).subscribe(data => {
                        console.log ("Data" + data);
                        if ( data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            console.log(data.message);
							showModal('#generalWarnOk');
                        } else {
                            console.log("Supervisor Authentication successfull..");
                            this.skillOverrideModuleType = "SFE";
                            this.supervisorAuthenticateSuccess = true;
							showModal('#supervisorOverride');
                        }
                    });
                    return;
                } else if (window.localStorage.getItem("moduleName") &&
                    window.localStorage.getItem("moduleName") == "SFE_MAT_ALLOC_SUPERVISOR_OVERRIDE") {
                    console.log("Module = " + window.localStorage.getItem("moduleName"));
                    this.expirationWarningFromMaterialAllocationLoad = true;
                    let params: any = {
                        "loginId":                   this.userData.loginId,
                        "validateSuperviseOverride": localStorage.getItem('validateSuperviseOverride'),
                        "ssoUser":                   true
                    };

                    this.angularDataService.supervisorAuthenticateForSamlUsers(params).subscribe(data => {
                        console.log("Data" + data);
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            console.log(data.message);
							showModal('#generalWarnOk');
                        } else {
                            this.supervisorAuthenticateSuccess = true;
							showModal('#supervisorOverride');
                        }
                    });
                    return;
                }
            }
        }
        //}

		this.stateParams = this.tipSharedService.navigationService.getCurrentParams();

        //SAML SETUP
        if (this.userData.userParameters && this.userData.userParameters.urlParams) {
            this.setStateParamsForSaml();
        }

        if ((this.userData.licenseInfo.nc && (this.userData.moduleId != this.enums.MODULE_NAME.SFE))) {
            if (this.userData.menuAccessMap.NCfrmNcProcess65 && this.stateParams) {
                let state = this.stateParams.state;
                if (state && state.includes("/app/nonconformance")) {
                    let module = this.stateParams.module;
                    if (module == "TC") {
                        let query = this.stateParams.query ? JSON.parse(this.stateParams.query) : null;
                        if (query) {
                            document.title = "TIPQA - " + this.lang().NONCONFORMANCE;
                            let paramsToNC = { "data": { "params": query } } ;
                            this.navigate(['/app/nonconformance/ncidentification'], paramsToNC, false);
                            return;
                        }
                    } else {
                        let params = {
                            "ncsn": this.stateParams.ncsn
                        };
                        if (state !== "" && params.ncsn !== "") {
                            //url.search = "";
                            //window.location.replace(url.href);

                            //Clear the url-params by setting inherit to false
                            document.title = "TIPQA - " + this.lang().NONCONFORMANCE;
                            this.navigate(['/app/nonconformance/ncidentification'], params, false);
                            return;
                        }
                    }
                }
            }

            if (this.userData.menuAccessMap.RIfrmRIInspect2 && this.stateParams) {
                let state = this.stateParams.state;
                if (state && state.includes("/app/receivinginspection")) {
                    let module = this.stateParams.module;
                    if (module == "TC") {
                        let query = this.stateParams.query ? JSON.parse(this.stateParams.query) : null;
                        if (query) {
                            document.title = "TIPQA - " + this.lang().RECEIVING_INSPECTION;
                            let paramsToRI = { "data": { "params": query } } ;
                            this.navigate(['/app/receivinginspection/receivinginspectionidentification'], paramsToRI, false);
                            return;
                        }
                    }
                }
            }

            if (this.userData.menuAccessMap.IPfrmIpInspect4 && this.stateParams) {
                let state = this.stateParams.state;
                if (state && state.includes("/app/ipinspect")) {
                    let module = this.stateParams.module;
                    if (module == "TC") {
                        let query = this.stateParams.query ? JSON.parse(this.stateParams.query) : null;
                        if (query) {
                            document.title = "TIPQA - " + this.lang().IN_PROCESS_INSPECTION;
                            let paramsToIP = { "data": { "params": query } } ;
                            this.navigate(['/app/ipinspect/ipinspectident'], paramsToIP, false);
                            return;
                        }
                    } else if (state.includes("/app/ipinspect/ipinspectlist")) {
                        this.navigate(['/app/ipinspect/ipinspectlist'], {}, false);
                        return;
                    }
                }
            }

            if (this.userData.menuAccessMap.IPfrmIpInspect4 && !objectIsEmpty(this.userData.userParameters) && !this.userData.userParameters.urlParams) {
                this.navigate(['/app/ipinspect/ipinspectlist'], {}, false);
                return;
            }

            //This is for redirecting to CA identification from other app
            if (this.userData.menuAccessMap.CAfrmCaProcess1 && this.stateParams) {
                let state = this.stateParams.state;
                if (state && state.includes("/app/correctiveaction")) {
                    let params = {
                        "casn": this.stateParams.casn
                    };
                    if (state !== "" && params.casn !== "") {
                        this.navigate(['/app/correctiveaction/caidentification'], params, false);
                        return;
                    }
                }
            }
            //This is for redirecting to CH identification from other app
            if (this.userData.menuAccessMap.CHfrmChProcess502 && this.stateParams) {
                let state = this.stateParams.state;
                if (state && state.includes("/app/complainthandling")) {
                    let params = {
                        "chsn": this.stateParams.chsn
                    };
                    if (state !== "" && params.chsn !== "") {
                        this.navigate(['/app/complainthandling/chidentification'], params, false);
                        return;
                    }
                }
            }
            //This is for redirecting to DM identification from other app
            if (this.stateParams) {
                let state = this.stateParams.state;
                if (state && state.includes("/app/documentmanagement/dmprocess")) {
                    if (this.userData.menuAccessMap.DMfrmDmProcess646) {
                        let params = {
                            "dmsn": this.stateParams.dmsn
                        };
                        if (state !== "" && params.dmsn !== "") {
                            this.navigate(['/app/documentmanagement/dmprocess/dmevaluation/dmparentdocument'], params);
                            return;
                        }
                    } else {
						showModal('#warningBasicModal');
                        this.navigate(['/app/dashboard']);
                        return;
                    }
                }
            }

            //This is for redirecting to AM identification from other app
            if (this.userData.menuAccessMap.AMfrmAMAudit384 && this.stateParams) {
                let state = this.stateParams.state;
                console.log("Line 466 transfer audit process=======>"+state);
                if (state && state.includes("/app/auditprocess")) {
                    console.log("Line 468 transfer audit process=======>"+state);
                    let params = {
                        "amsn": this.stateParams.amsn
                    };
                    if (state !== "" && params.amsn !== "") {
                        this.navigate(['/app/auditprocess/identification'], params);
                        return;
                    }
                }
            }

            //This is for redirecting to APQ identification from other app
            if (this.userData.menuAccessMap.APQfrmApqProcess1075 && this.stateParams) {
                let state = this.stateParams.state;
                if (state && state.includes("/app/advproductquality")) {
                    let params = {
                        "apqsn": this.stateParams.apqsn
                    };
                    if (state !== "" && params.apqsn !== "") {
                        this.navigate(['/app/advproductquality/apqidentification'], params, false);
                        return;
                    }
                }
            }

            //This is for redirecting to CM identification from other app
            if (this.userData.menuAccessMap.CMfrmCmProcess1130 && this.stateParams) {
                let state = this.stateParams.state;
                if (state && state.includes("/app/changemanagement")) {
                    let params = {
                        "cmsn": this.stateParams.cmsn
                    };
                    if (state !== "" && params.cmsn !== "") {
                        this.navigate([state], params, false);
                        return;
                    }
                }
            }

            //This is for redirecting to RSK identification from other app
            if (this.userData.menuAccessMap.RSKfrmRskProcess1114 && this.stateParams) {
                let state = this.stateParams.state;
                if (state && state.includes("/app/riskmanagement")) {
                    let params = {
                        "rsksn": this.stateParams.rsksn
                    };
                    if (state !== "" && params.rsksn !== "") {
                        this.navigate([state], params, false);
                        return;
                    }
                }
            }
        }
        if (this.userData.dmViewerOnly) {
            this.navigate(['/app/documentviewer/documentviewerquery']);
            return;
        }
        // new tab will not allow params so session storage will be used
        let workFlowTab = lodash.clone(this.userData.moduleId);
        if (window.localStorage.getItem("tabWorkFlow") && window.localStorage.getItem("tabWorkFlow") != "") {
            workFlowTab = lodash.clone(window.localStorage.getItem("tabWorkFlow"));
            //need to set module id so it loads screens properly
            this.userData.moduleId = lodash.clone(workFlowTab);
            window.localStorage.removeItem('tabWorkFlow');
        }
        if (window.localStorage.getItem("isSamlUser") && window.localStorage.getItem("isSamlUser") != "" && window.localStorage.getItem("isSamlUser") == "true") {
            console.log("isSamlUser: " + window.localStorage.getItem("isSamlUser"));
            this.userData.samlUser = true;
            window.localStorage.removeItem('isSamlUser');
        }
        let sfeLoadUrl = null;
        if (workFlowTab == this.enums.MODULE_NAME.SFE) {
            sfeLoadUrl = this.getSFELoadURL();
        }
        if(!this.stateParams.workFlowChangedFromFavorite) {
            this.navigateToModuleWhileLogInOrChangeBU(workFlowTab, sfeLoadUrl);
        } else {
            this.tipSharedService.appDomain.dispatchEvent("CHANGE_WORKFLOW_FROM_FAVORITE");
        }
    }

    setStateParamsForSaml() {
        let originalUrl = window.location.href.replace("#/app/transfer", "index.spa.html" + this.userData.userParameters.urlParams + "#");
        let url = new URL(originalUrl);
        this.stateParams.state = url.searchParams.get("state");
        this.stateParams.module = url.searchParams.get("module");
        if (this.stateParams.state && this.stateParams.state.includes("/app/nonconformance")) {
            this.stateParams.ncsn = url.searchParams.get("ncsn");
        }
        if(this.stateParams.state && this.stateParams.state.includes("/app/receivinginspection")){
            this.stateParams.query = url.searchParams.get("query") ? JSON.parse(url.searchParams.get("query")) : null;
        }
        if (this.stateParams.state && this.stateParams.state.includes("/app/ipinspect")) {
            this.stateParams.query = url.searchParams.get("query") ? JSON.parse(url.searchParams.get("query")) : null;
        }
        if (this.stateParams.state && this.stateParams.state.includes("/app/correctiveaction")) {
            this.stateParams.casn = url.searchParams.get("casn");
        }
        if (this.stateParams.state && this.stateParams.state.includes("/app/complainthandling")) {
            this.stateParams.chsn = url.searchParams.get("chsn");
        }
        if (this.stateParams.state?.includes("/app/documentmanagement/dmprocess")) {
            this.stateParams.dmsn = url.searchParams.get("dmsn");
        }
        if (this.stateParams.state?.includes("/app/auditprocess")) {
            this.stateParams.amsn = url.searchParams.get("amsn");
        }
        if (this.stateParams.state && this.stateParams.state.includes("/app/advproductquality")) {
            this.stateParams.apqsn = url.searchParams.get("apqsn");
        }
        if (this.stateParams.state && this.stateParams.state.includes("/app/changemanagement")) {
            this.stateParams.cmsn = url.searchParams.get("cmsn");
        }
        if (this.stateParams.state && this.stateParams.state.includes("/app/riskmanagement")) {
            this.stateParams.rsksn = url.searchParams.get("rsksn");
        }
    }

	performOverride() {
        if (window.localStorage.getItem("moduleName") && window.localStorage.getItem("moduleName") == "SFE_SUPERVISOR_OVERRIDE" && this.skillOverrideModuleType == "SFE" && this.overrideComments) {
			console.log("saving SFE Skill override comments");
			TipAttachmentBarComponent.saveAttachmentBars([this.skillLevelResultsAttachment]).then(() => {
				let params: any = {
					"modLinkFrom": localStorage.getItem('modLinkFrom'),
					"modLinkPk": localStorage.getItem('modLinkPk'),
					"overrideAttachmentGrp": this.skillLevelResultsAttachSettings.attachmentGrp,
					"whoApproved": this.userData.loginId,
					"overriddenFor": localStorage.getItem('overriddenFor'),
					"businessUnit": this.userData.businessUnit,
					"comments": this.overrideComments,
					"module": "G"
				};
				this.angularDataService.saveSkillOverride(params).pipe(map(response => response.body))
					.subscribe(data => {
						if (data.message) {
							this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
							showModal("#generalWarnOk");
						} else {
							hideModal("#supervisorOverride");
							this.warningMessage = this.lang().AUTHENTICATION_SUCCESSFUL;
							showModal("#generalWarnOk");
							setTimeout(() => {
								this.clearOverrideLocalStorage();
							}, 300);
						}
					});
            });
        } else if ((this.skillOverrideModuleType == "RI" || this.skillOverrideModuleType == "IP" || this.skillOverrideModuleType == "GT") && this.overrideComments) {
            console.log("Perform Override" + this.skillOverrideModuleType);
            TipAttachmentBarComponent.saveAttachmentBars([this.skillLevelResultsAttachment]).then(() => {
                let params: any = {
                    "modLinkFrom":           localStorage.getItem('modLinkFrom'),
                    "modLinkPk":             localStorage.getItem('modLinkPk'),
                    "overrideAttachmentGrp": this.skillLevelResultsAttachSettings.attachmentGrp,
                    "whoApproved":           this.userData.loginId,
                    "overriddenFor":         localStorage.getItem('overriddenFor'),
                    "businessUnit":          this.userData.businessUnit,
                    "comments":              this.overrideComments,
                    "module":                this.skillOverrideModuleType
                };
				this.angularDataService.saveSkillOverride(params).pipe(map(response => response.body))
					.subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        showModal("#generalWarnOk");
                    } else {
						hideModal("#supervisorOverride");
                        this.warningMessage = this.lang().AUTHENTICATION_SUCCESSFUL;
						showModal("#generalWarnOk");
						setTimeout(() => {
                            this.clearOverrideLocalStorage();
                        }, 300);
                    }
                });
            });
        } else if (window.localStorage.getItem("moduleName") == "SFE_MAT_ALLOC_SUPERVISOR_OVERRIDE" && this.overrideComments) {
            let inventoryOverrideItemNumbers = window.localStorage.getItem('sfeMatAllocationItemNumbers') != null ? JSON.parse(window.localStorage.getItem('sfeMatAllocationItemNumbers')) : [];
            let record: any = {};
            record.inventoryItemNumber = window.localStorage.getItem("inventoryItemNumberSfeMatAlloc");
            record.overrideComments = this.overrideComments;
            record.attachmentGrp = this.skillLevelResultsAttachSettings.attachmentGrp;
            inventoryOverrideItemNumbers.push(record);
            window.localStorage.setItem('sfeMatAllocationItemNumbers', JSON.stringify(inventoryOverrideItemNumbers));
            window.localStorage.setItem('whoApproved', this.userData.loginId);
			hideModal("#supervisorOverride");
            this.warningMessage = this.lang().AUTHENTICATION_SUCCESSFUL;
			showModal("#generalWarnOk");
			setTimeout(() => {
                this.clearMaterialExpLocalStorage();
            }, 300);
        } else {
            this.drawRedBorder = true;
            this.authenticateWarningMessage = this.lang().SUPPERVISOR_COMMENT_WARNING;
            this.errorMessageShow = true;
        }
    }

	saveResultAttachments (attachmentGrp) {
    }

    cancelClickedFromSkillLevelWarnModal() {
        TipAttachmentBarComponent.cancelAttachmentBars([this.skillLevelResultsAttachment]).then(() => {
			setTimeout(() => {
				hideModal("#supervisorOverride");
            }, 0);
        });
    }

    reAuthAttemptYes() {
		setTimeout(() => {
            window.open("../saml/login", '_blank');
			showModal("#newuserDetectMessage");
        }, 2000);
    }

    reAuthAttemptNo() {
        if(window.localStorage.getItem("chgPwNextLogin") && window.localStorage.getItem("loginIdModify")) {
            window.localStorage.removeItem('chgPwNextLogin');
            window.localStorage.removeItem('confirmpassword');
            window.localStorage.removeItem('loginIdModify');
            window.localStorage.removeItem('loginIdToChangePassword');
            window.localStorage.removeItem('newpassword');
            window.localStorage.removeItem('password');
        } else {
            window.localStorage.clear();
        }

		setTimeout(() => {
            window.close();
        }, 2000);
    }

	openForcePassword() {
        this.loginId = this.userData.loginId;
        this.password = "";
        this.newpassword = "";
        this.confirmpassword = "";
		hideModal('#forceChangeFailed');
		showModal('#forcePassword');
    }

	warningClickOk() {
		hideModal("#warningMessAppr");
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
        let params: any = {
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
        this.angularDataService.createOrUpdateNcApproval(params).pipe(map(response => response.body))
            .subscribe( data => {
                let message = data.message;
                if (message ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.lang()[message];
                    }
					showModal('#warningMessAppr');
                } else {
                    if (window.localStorage.getItem("approvalStatus") == "ACC") {
                        this.warningMessage = this.lang().APPROVAL_SUCCESSFULLY_APPROVED;
                        //Process to Next state of NC Approval
                        this.ncProcess(true);
						showModal('#approvalSuccessfulModal');
                    } else {
                        this.warningMessage = this.lang().APPROVAL_SUCCESSFULLY_REJECTED;
						showModal('#approvalSuccessfulModal');
                    }
					setTimeout(() => {
                        this.clearNcLocalStorage();
                    }, 300);
                }
            });
    }

    ncProcess(canAutoProcess) {
        if (canAutoProcess) {
            let approvedList = [];
            let param: any = {
                "ncsn":         localStorage.getItem('moduleSn'),
                "businessUnit": localStorage.getItem('businessUnit')
            };
            this.angularDataService.getNCApprovals( param ).pipe(map(response => response.body))
                .subscribe( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
						this.navigate(['error'], { "data": data.message });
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
							this.navigate(['/app/nonconformance/ncidentification'], params, false);
							hideModal('#approvalSuccessfulModal');
                        }
                    }
                } );
        }
    }

	processToNextNcStatus () {
        let params: any = {
            "ncsn":         localStorage.getItem('moduleSn'),
            "businessUnit": localStorage.getItem('businessUnit'),
            "loginId":      localStorage.getItem('loginId')
        };
        this.angularDataService.getNextStatusAssignTo( params ).pipe(map(response => response.body))
		.subscribe( data => {
            if ( data.message ) {
                this.warningMessage = data.message;
				showModal('#warningMessNcAppr');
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
                        this.angularDataService.getApprovalData( params ).pipe(map(response => response.body))
                            .subscribe( result => {
                                if ( result.message ) {
                                    this.warningMessage = this.lang()[result.message];
                                    showModal('#warningMessNcAppr');
                                } else {
                                    this.loginIdData = result.loginIdList;
                                    if ( this.loginIdData && this.loginIdData.length > 0 ) {
                                        // this.loginIdGridConfig = this.getLoginIdGridConfig();
                                        this.doProcessToNextStatus = true;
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
        let params: any = {
            "ncsn":         localStorage.getItem('moduleSn'),
            "businessUnit": localStorage.getItem('businessUnit'),
            "loginId":      localStorage.getItem('loginId'),
            "ncWhoResp":    localStorage.getItem('loginId')
        };
        this.ncApprovalsService.processToNextNcStatus( params ).subscribe( data =>{
                if ( data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    if (data.message == "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                        this.warningMessage = this.lang().DISPOSITION_PREVENT_CLOSURE_ON_WCL;
						showModal('#warningMessNcAppr');
                    } else if (data.message.includes(this.lang().A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                        this.warningMessage = data.message;
						showModal('#warningMessNcAppr');
                    } else {
                        this.warningMessage = this.lang().COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
						showModal('#warningMessNcAppr');
                    }
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.warningMessage = this.lang().IP_MOD_LINK_CAN_NOT_BE_COMPLETED;
						showModal('#warningMessNcAppr');
                    }
                }
            } );
    }

	dmUpdateAppr() {
        let params: any = {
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
        this.angularDataService.saveOrUpdateDmAppr(params).pipe(map(response => response.body))
		.subscribe(data => {
            if ( data.message ) {
                if (this.lang()[data.message]) {
                    this.warningMessage = this.lang()[data.message];
					showModal('#warningMessAppr');
                } else {
                    this.warningMessage = data.message;
					showModal('#warningMessAppr');
                }
            } else {
                if (window.localStorage.getItem("approvalStatus") == "ACC") {
                    this.warningMessage = this.lang().APPROVAL_SUCCESSFULLY_APPROVED;
					showModal('#approvalSuccessfulModal');
                    this.dmProcess(true);
                } else {
                    this.warningMessage = this.lang().APPROVAL_SUCCESSFULLY_REJECTED;
					showModal('#approvalSuccessfulModal');
                }
				setTimeout(() => {
                    this.clearDmLocalStorage();
                }, 300);
            }
        });
    }

	dmProcess(canAutoProcess) {
        if (canAutoProcess) {
            let params: any = {
                'dmsn':         localStorage.getItem('moduleSn'),
                'businessUnit': localStorage.getItem('businessUnit'),
                'dmStatus':     'WA'
            };
            this.angularDataService.documentProcessToNextStatus(params).pipe(map(response => response.body))
                .subscribe( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.navigate(['error'], { "data": data.message });
                    } else {
                        let sParams = {
                            "dmsn":          params.dmsn,
                            "goToApprovals": true
                        };
						hideModal('#approvalSuccessfulModal');
                        this.navigate(['/app/documentmanagement/dmprocess/dmevaluation/dmparentdocument'], sParams, false);

                        //$log.info('documentprocess return values', data);
                        //this.$timeout(() => {
                        //    window.close();
                        //}, 300);
                    }
                });
        }
    }

	caUpdateAppr() {
        let params: any = {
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
        this.angularDataService.createOrUpdateCaApproval( params ).pipe(map(response => response.body))
            .subscribe( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    if (this.lang()[data.message]) {
                        this.warningMessage = this.lang()[data.message];
						showModal('#warningMessAppr');
                    } else {
                        this.warningMessage = data.message;
						showModal('#warningMessAppr');
                    }
                } else {
                    if (window.localStorage.getItem("approvalStatus") == "ACC") {
                        this.warningMessage = this.lang().APPROVAL_SUCCESSFULLY_APPROVED;
						showModal('#approvalSuccessfulModal');
                        //Process to Next state of CA Approval
                        this.caProcess(null, true);
                    } else {
                        this.warningMessage = this.lang().APPROVAL_SUCCESSFULLY_REJECTED;
						showModal('#approvalSuccessfulModal');
                    }

					setTimeout(() => {
                        this.clearCaLocalStorage();
                    }, 300);
                }
            } );
    }

    caProcess (reassignTo, canAutoProcess) {
        let approvedList = [];
        if (canAutoProcess) {
            let param: any = {
                "casn":         localStorage.getItem('moduleSn'),
                "businessUnit": localStorage.getItem('businessUnit'),
            };
            this.angularDataService.getCAApprovals( param ).pipe(map(response => response.body))
                .subscribe( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
						this.navigate(['error'], { "data": data.message });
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
							hideModal('#approvalSuccessfulModal');
                            this.navigate(['/app/correctiveaction/caidentification'], params, false);
                        }
                    }
                } );
        }
    }

	processToWFL (reassignTo) {
        let params: any = {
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
		this.angularDataService.processCa(params).pipe(map(response => response.body))
			.subscribe(data => {
				$log.info('Received: ', data);
				if (data.message) {
					if (this.lang()[data.message]) {
						this.warningMessage = this.lang()[data.message];
						showModal('#warningMessCaAppr');
					} else {
						this.warningMessage = data.message;
						showModal('#warningMessCaAppr');
					}
				}
			});
    }

	chUpdateAppr() {
        let params: any = {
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
        this.angularDataService.createOrUpdateChApproval( params ).pipe(map(response => response.body))
            .subscribe( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
					showModal('#warningMessAppr');
                } else {
                    if (window.localStorage.getItem("approvalStatus") == "ACC") {
                        this.warningMessage = this.lang().APPROVAL_SUCCESSFULLY_APPROVED;
						showModal('#approvalSuccessfulModal');
                        this.chProcess(true);
                    } else {
                        this.warningMessage = this.lang().APPROVAL_SUCCESSFULLY_REJECTED;
						showModal('#approvalSuccessfulModal');
                    }

					setTimeout(() => {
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
				hideModal('#approvalSuccessfulModal');
                this.navigate(['/app/complainthandling/chidentification'], params, false);
            }
        }
    }

	processToNextChStatus () {
        let params: any = {
            "chsn":         localStorage.getItem('moduleSn'),
            "businessUnit": localStorage.getItem('businessUnit'),
            "loginId":      localStorage.getItem('loginId')
        };
		this.angularDataService.getNextStatusAssignTo(params).pipe(map(response => response.body))
			.subscribe(data => {
				if (data.message) {
					this.warningMessage = data.message;
					showModal('#warningMessChAppr');
				} else {
					if (data.approvalGroup && data.approvalGroup.length > 0) {
						this.nextStatusAssignee = data.approvalGroup;
						if (this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase()) {
							this.chRecord.chWhoResp = this.nextStatusAssignee;
							this.processToNextChStatus();
						} else {
							params = {
								"businessUnit": localStorage.getItem('businessUnit'),
								"approvalGroup": this.nextStatusAssignee
							};
							this.angularDataService.getApprovalData(params).pipe(map(response => response.body))
								.subscribe(result => {
									if (result.message) {
										if (this.lang()[result.message]) {
											this.warningMessage = this.lang()[result.message];
										} else {
											this.warningMessage = result.message;
										}
										showModal('#warningMessChAppr');
									} else {
										this.chRecord.chWhoResp = result.approvalGroup;
										this.processToNextChStatus();
									}
								});
						}
					} else {
						this.processToNextChStatus();
					}
				}
			});
    }

	forceChangePSW() {
        let params = {
            "password":        this.password,
            "newpassword":     this.newpassword,
            "confirmpassword": this.confirmpassword
        };
        this.angularDataService.changePassword(params).subscribe(result =>{
            let message = result.message;
            console.log(message);
            if (message == "SUCCESS") {
                this.frcPasswordChange = false;
				hideModal('#forcePassword');
				showModal('#successForce');
                this.loginId = "";
                this.password = "";
                this.newpassword = "";
                this.confirmpassword = "";
            } else {
                let messageMap = this.lang();
                if (message) {
                    this.error = messageMap[message];
                }
				hideModal('#forcePassword');
				showModal('#forceChangeFailed');
            }
        });
    }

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
		hideModal('#successForce');
		hideModal('#forcePassword');
		hideModal('#forceChangeFailed');
		setTimeout(() => {
            if (this.userData.requirePinCreation === 'T') {
                this.openCreatePin();
            } else {
                this.doTransfer();
            }
        }, 200);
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
        // window.localStorage.removeItem('overriddenFor');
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
        let sfeLoadUrl = null;
        let menuList = getSFEMenuList(this);
        let menuItem = lodash.get(menuList, 'megaMenu.menuItem');
        if (!isNullOrUndefined(menuItem)) {
            sfeLoadUrl = this.getSFEUrlFromSFEMenuItem(menuItem);
        }
        return sfeLoadUrl;
    }

    viewInfoDrilldown(value: string, caption: string, drilldownType: string): void {
        let params: InfoDrilldownRequestDTO = {
            drilldownType: INFO_DRILLDOWN_TYPE[drilldownType],
            drilldownValue: value,
            businessUnit: this.userData.businessUnit
        }
        this.infoDrillDown.showInfoDrilldown(caption, params);
    }

    licenseWarnYesClicked(): void {
        if(!this.shouldPreventGeneralWarnOk) {
            hideModal('#licenseWarnOk');
            this.forceChangePasswordOrDoTransfer();
        }
    }

    licenseWarnNoClicked(): void {
        hideModal('#licenseWarnOk');
        this.tipSharedService.appDomain.dispatchEvent("LOGOUT");
    }

    licenseHandleKeydown(event): void {
        if (event.key === 'Escape') {
          this.licenseWarnYesClicked();
      }
    }

    openCreatePin(): void {
        this.loginId = this.userData.loginId;
        this.pin = "";
        this.confirmPin = "";
        this.pinCriteriaError = "";
        this.pinMatchError = "";
        this.pinMinLength = this.userData.pinMinLength;
        this.enforcePinComplexity = this.userData.enforcePinComplexity;
        this.pinNumToRemember = this.userData.pinNumToRemember;
        this.pinCharRangeLabel = this.getVariMessage('PIN_COMPLEXITY_CHAR_RANGE')
            .replace('%1%', String(this.pinMinLength));
        this.pinNoReuseLabel = this.getVariMessage('PIN_COMPLEXITY_NO_REUSE')
            .replace('%1%', String(this.pinNumToRemember));
        this.showPin = false;
        this.showConfirmPin = false;
        showModal('#createPin');
        setTimeout(() => {
            const el = document.getElementById('newPin');
            if (el) el.focus();
        }, 300);
    }

    onConfirmPinBlur(): void {
        if (this.confirmPin && this.pin !== this.confirmPin) {
            this.tipSharedService.messageDialogBoxService.show(
                this.getVariMessage('PIN_MISMATCH_PREVENT'),
                this.enums.MESSAGE_DIALOG_BOX.OK
            ).then(() => {
                // WR-0004.08: return cursor to Re-enter PIN field after Ok
                setTimeout(() => {
                    const el = document.getElementById('confirmPin');
                    if (el) el.focus();
                }, 100);
            });
        }
    }

    submitCreatePin(): void {
        // PREVENT-UM-0002: validate PIN length before backend call
        const pinLength = this.pin ? this.pin.length : 0;
        if ((this.pinMinLength && pinLength < this.pinMinLength) || pinLength > 40) {
            this.tipSharedService.messageDialogBoxService.show(
                this.getVariMessage('PIN_LENGTH_PREVENT'),
                this.enums.MESSAGE_DIALOG_BOX.OK
            ).then(() => {
                setTimeout(() => {
                    const el = document.getElementById('newPin');
                    if (el) el.focus();
                }, 100);
            });
            return;
        }
        // PREVENT-UM-0005: validate PIN complexity (only when enforcePinComplexity is T)
        if (this.enforcePinComplexity === 'T' && this.pin && this.pin.length > 0) {
            const allSame = this.pin.split('').every(c => c === this.pin[0]);
            const isSequential = this.pin.length > 1 && this.pin.split('').every((c, i) => {
                if (i === 0) return true;
                return c.charCodeAt(0) === this.pin.charCodeAt(i - 1) + 1;
            });
            if (allSame || isSequential) {
                this.tipSharedService.messageDialogBoxService.show(
                    this.getVariMessage('PIN_COMPLEXITY_PREVENT'),
                    this.enums.MESSAGE_DIALOG_BOX.OK
                ).then(() => {
                    setTimeout(() => {
                        const el = document.getElementById('newPin');
                        if (el) el.focus();
                    }, 100);
                });
                return;
            }
        }
        let params = {
            "pin": this.pin,
            "confirmPin": this.confirmPin
        };
        this.angularDataService.createPin(params).subscribe(result => {
            let message = result.message;
            if (message === "SUCCESS") {
                hideModal('#createPin');
                showModal('#successCreatePin');
                this.pin = "";
                this.confirmPin = "";
                this.pinCriteriaError = "";
                this.pinMatchError = "";
            } else {
                let messageMap = this.lang();
                this.pinCriteriaError = "";
                this.pinMatchError = "";
                if (message === "YOUR_PIN_DOES_NOT_MATCH") {
                    this.pinMatchError = messageMap[message] || message;
                } else {
                    this.pinCriteriaError = messageMap[message] || message;
                }
            }
        });
    }

    doneCreatePin(): void {
        hideModal('#successCreatePin');
        setTimeout(() => {
            this.doTransfer();
        }, 200);
    }

    cancelCreatePin(): void {
        // SOFT-UM-0005: confirm before logging out
        this.tipSharedService.messageDialogBoxService.show(
            this.getVariMessage('PIN_CANCEL_SOFT'),
            this.enums.MESSAGE_DIALOG_BOX.YESNO
        ).then(response => {
            if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                // WR-0004.15: Yes → logout
                hideModal('#createPin');
                this.tipSharedService.appDomain.dispatchEvent("LOGOUT");
            } else {
                // WR-0004.16: No → return cursor to Create PIN field
                setTimeout(() => {
                    const el = document.getElementById('newPin');
                    if (el) el.focus();
                }, 100);
            }
        });
    }

    forceChangePasswordOrDoTransfer(): void {
        this.forcePasswordChange = this.userData.forcePasswordChange;
        if (this.forcePasswordChange === 'T') {
            this.tipSharedService.appDomain.dispatchEvent('FORCE_PASSWORD_CHANGE_LOGIN');
        } else {
            this.forcePinChange = this.userData.forcePinChange;
            if (this.forcePinChange === 'T') {
                this.tipSharedService.appDomain.dispatchEvent('FORCE_PIN_CHANGE_LOGIN');
            } else {
                this.requirePinCreation = this.userData.requirePinCreation;
                if (this.requirePinCreation === 'T') {
                    this.openCreatePin();
                } else {
                    if (isObjectNullOrEmpty(this.lang())) {
                        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                            this.doTransfer();
                        });
                    } else {
                        this.doTransfer();
                    }
                }
            }
        }
    }

    afterForcePwDone(): void {
        this.forcePinChange = this.userData.forcePinChange;
        if (this.forcePinChange === 'T') {
            this.tipSharedService.appDomain.dispatchEvent('FORCE_PIN_CHANGE_LOGIN');
        } else {
            this.requirePinCreation = this.userData.requirePinCreation;
            if (this.requirePinCreation === 'T') {
                this.openCreatePin();
            } else {
                this.doTransfer();
            }
        }
    }

    afterForcePinDone(): void {
        this.requirePinCreation = this.userData.requirePinCreation;
        if (this.requirePinCreation === 'T') {
            this.openCreatePin();
        } else {
            this.doTransfer();
        }
    }
}
