'use strict';
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CaTypeService } from './caType.service';
import { CaTypeDomain } from './caType.domain';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { LocalizationServiceType } from 'src/sm_client/app/common/localizationService/localizationService.type';
import CaTypeCommonController from './caTypeCommonController';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { NavigationService } from '../../../../../services/navigation.service';

@Component({
	selector: 'ca-type',
    templateUrl: './caType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class CaType extends CaTypeCommonController implements OnInit, OnDestroy {
    caTypeService: CaTypeService;
    caTypeDomain: CaTypeDomain;
    navigationService: NavigationService;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    useHistory: boolean | null;
    domain: CaTypeDomain;

    constructor(caTypeService: CaTypeService, caTypeDomain: CaTypeDomain, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("caType", caTypeService, caTypeDomain, navigationService, tipSharedService, router);
        this.domain = caTypeDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.caTypeService = caTypeService;
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.useHistory = null;
        this.domain.allAttachmentBarComponents = [];
        this.hasSavedAttachmentBars = false;
        this.setScreenStatus();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

	activate() {
        super.activate();
        if (!this.navigationService.getCurrentState().name.includes('/app/catype/catypeuiconfig')) {
            this.domain.localizationService = this.createLocalizationService(this.angularDataService);
            this.domain.localizationService.initialize(true);
        }
    }

	createLocalizationService(angularDataService) {
        let options: LocalizationServiceType = {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message) => this.showWarningMessage(message),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.domain.dispatchEvent('UI_CONFIG_LANGUAGE_CHANGED');
            }
        }
        return new LocalizationService(this.tipSharedService, options);
    }

	isSelectingNewLanguageAllowed() {
        if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

	isUiLabelEditEnabled() {
        return this.userData.isWebAdmin;
    }

	showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

	prevRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.caTypeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.caTypeGridResults.length - 1;
            this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
        }
    }

    allowNext() {
        return this.allowNavigation() && this.domain.currentRecordIndex < ( this.domain.caTypeGridResults.length - 1 );
    }

    allowPrev() {
        return this.allowNavigation() && this.domain.currentRecordIndex > 0;
    }

    allowNavigation() {
        return this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 1 && !this.domain.recordEdited && this.domain.saveDataDisable && !this.domain.relationDataEdited;
    }

	createNewCaType() {
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord = this.getNewCAType();
        if (this.userData.menuAccessMap.CAfrmCaType416 && this.userData.menuAccessMap.CAfrmCaType416.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.isScreenReadOnly = false;
        }
        this.navigate(['/app/catype/activation'], {});
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_TYPE_WITH_RELATIONS_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "type":         this.domain.currentSelectedRecord.type,
            "businessUnit": this.userData.businessUnit
        };
        this.caTypeService.deleteCaTypeRecord(params).subscribe(data => {
            if (data?.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

	removeFromGrid() {
        if (this.domain.caTypeGridData.length > 0) {
            let index = this.domain.caTypeGridData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
            if (index != -1) {
                this.domain.caTypeGridData.splice(index, 1);
                index = this.domain.caTypeGridOriginalData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.caTypeGridOriginalData.splice(index, 1);
                index = this.domain.caTypeGridResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.caTypeGridResults.splice(index, 1);
                this.domain.createMapSource();
                if (this.domain.caTypeGridResults.length > 0) {
                    if (this.domain.caTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.caTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

	saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveChanges());
        }
    }

   async saveChanges() {
        if (!await this.validateAllLoginIds()) {
            return;
        }
        this.convertDataForServer(this.domain.currentSelectedRecord);
        let params = {
            "caTypeRecord": this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.newRecord,
            "useHistory":   this.useHistory
        };
        if (params.caTypeRecord.type && params.caTypeRecord.type != '') {
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.caTypeService.updateSaveCaTypeRecord(params).subscribe(data => {
                    if (data?.message == "DUPLICATE_CA_TYPE_USE_HISTORY") {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.useHistory = true;
                                } else {
                                    this.useHistory = false;
                                }
                                this.saveChanges();
                            });
                    } else if (data?.message) {
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.useHistory = null;
                        this.domain.currentSelectedRecordOriginalData = data.caTypeRecord;
                        this.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                        this.updateDmWhereUsedList();
                        this.updateCaTypeGridData();
                        this.domain.clearFlags();
                        this.domain.dispatchEvent("CA_TYPE_RECORD_CHANGED");
                        this.domain.dispatchEvent("SAVE_CONFIGURATION");
                    }
                });
            });
        } else {
            this.messageDialogBoxService.show("Enter CA Type", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

	updateCaTypeGridData() {
		if (this.domain.currentSelectedRecordOriginalData?.typeRev && this.domain.currentSelectedRecordOriginalData.typeRev > 1) {
			if (this.domain.caTypeGridOriginalData && this.domain.caTypeGridOriginalData.length > 0) {
				let rowIndex = this.domain.caTypeGridOriginalData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
				if (rowIndex != -1) {
					this.domain.caTypeGridOriginalData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
				}
			}
			if (this.domain.caTypeGridData && this.domain.caTypeGridData.length > 0) {
				let rowIndex = this.domain.caTypeGridData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
				if (rowIndex != -1) {
					this.domain.caTypeGridData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
					this.domain.createMapSource();
				}
			}
			if (this.domain.caTypeGridResults && this.domain.caTypeGridResults.length > 0) {
				let rowIndex = this.domain.caTypeGridResults.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
				if (rowIndex != -1) {
					this.domain.caTypeGridResults[rowIndex] = this.domain.currentSelectedRecordOriginalData;
				}
			}
		} else {
			this.domain.caTypeGridOriginalData.push(this.domain.currentSelectedRecordOriginalData);
			this.domain.caTypeGridData.push(this.domain.currentSelectedRecordOriginalData);
			this.domain.caTypeGridResults.push(this.domain.currentSelectedRecordOriginalData);
			this.domain.createMapSource();
		}
	}

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
            this.domain.clearFlags();
            this.domain.localizationService?.cancelChanges();
            this.domain.dispatchEvent('CANCEL_CA_TYPE_CHANGES');
        });
    }

	getNewCAType() {
        return {
            "activateFirstPass":               "F",
            "activateFirstPassValue":          false,
            "activateHumanFactor":             "F",
            "activateHumanFactorValue":        false,
            "activateParallelEmails":          "F",
            "activateParallelEmailsValue":     false,
            "activateTaskPlanningDis":         "F",
            "activateTaskPlanningDisValue":    false,
            "allowCaInSrRptValue":             false,
            "allowPopupPrinting":              "T",
            "allowPortalViewWoCauseValue":     false,
            "allowTypeEditTaskPlanReq":        "F",
            "allowTypeEditTaskPlanReqValue":   false,
            "alwIdentEdit":                    "F",
            "alwRvrsFromClsValue":             false,
            "alwVdFromClsValue":               true,
            "alwVdFromNewValue":               true,
            "alwVdFromWaValue":                true,
            "alwVdFromWcaValue":               true,
            "alwVdFromWclValue":               true,
            "alwVdFromWflValue":               true,
            "appliesToPsValue":                false,
            "appliesToSrValue":                false,
            "approveAssignmnt":                null,
            "attachmentGrp":                   0,
            "autoAssignAuthorWa":              "F",
            "autoAssignAuthorWaValue":         false,
            "autoAssignAuthorWcl":             "F",
            "autoAssignAuthorWclValue":        false,
            "autoAssignAuthorWfl":             "F",
            "autoAssignAuthorWflValue":        false,
            "businessUnit":                    this.userData.businessUnit,
            "buyerValidate":                   "O",
            "caShowCaDesc":                    "F",
            "caShowCcDesc":                    "F",
            "caTypeClass":                     "CP",
            //caTypePk: 44,
            "calcRespWWrkday":                 "F",
            "calcRespWWrkdayValue":            false,
            "calcWflDueWithDefFlwDays":        "F",
            "calcWflDueWithDefFlwDaysValue":   false,
            "categoryValidate":                "O",
            "commentsMtsn":                    0,
            "consolidateTaskPlan":             "F",
            "consolidateTaskPlanValue":        false,
            "containment":                     "F",
            "containmentValue":                false,
            "contractValidate":                "O",
            "costValidate":                    "O",
            "custCaNumberValidate":            "O",
            "custDueDateValidate":             "O",
            "customerNumberValidate":          "O",
            "dateSubmitToCustValidate":        "O",
            "defLocValidate":                  "O",
            "defaultContainDays":              null,
            "dfltFollowupDays":                null,
            "dfltRespDays":                    null,
            "disableTaskPlan":                 "T",
            "enableTaskPlan":                  "F",
            "drawingNumValidate":              "O",
            "drawingRevValidate":              "O",
            "editAssocDocsWoReverseValue":     false,
            "editAssocPartsWoReverseValue":    false,
            "editCaDescOnCauseTabValue":       false,
            "editCaOnCauseTabValue":           false,
            "editCaPriorityWoReverseValue":    false,
            "editCatOnDiscrepTabValue":        false,
            "editCauseDescOnCauseTabValue":    false,
            "editCauseOnCauseTabValue":        false,
            "editCustDueDateWoReverseValue":   false,
            "editDateActDueOnFlwTabValue":     false,
            "editDateEffOnFlwTabValue":        false,
            "editDateExtendedWoReverseValue":  false,
            "editDateRespDueWoReverseValue":   false,
            "editDateRespRecWoReverseValue":   false,
            "editDateSubCustWoReverseValue":   false,
            "editDefLocOnDiscrepTabValue":     false,
            "editDiscDescOnDiscrepTabValue":   false,
            "editFactoryWoReverseValue":       false,
            "editFlwCommOnFlwTabValue":        false,
            "editFracasWoReverseValue":        false,
            "editLocationCodeWoReverseValue":  false, // DDD: Changed to false for 37679
            "editPartWoReverseValue":          false,
            "editPopupWoReverseDiscValue":     false,
            "editPopupWoReverseFlwValue":      false,
            "editPopupWoReverseIdValue":       false,
            "editPopupWoReverseWcaValue":      false,
            "editPrevDescOnCauseTabValue":     false,
            "editProcessOnDiscrepTabValue":    false,
            "editProjContWoReverseValue":      false,
            "editQtyEffOnFlwTabValue":         false,
            "editSummaryWoReverseValue":       false,
            "editSupplierWoReverseValue":      false,
            "editTaskPlanDateComplete":        "F",
            "editTaskPlanDateCompleteValue":   false,
            "editUnitEffOnFlwTabValue":        false,
            "editWorkCenterWoReverseValue":    false,
            "editWorkOrderWoReverseValue":     false,
            "effectiveness":                   "F",
            "effectivenessValue":              "F",
            "emergencyResponse":               "F",
            "emergencyResponseValue":          false,
            "enableApprovalRelation":          "F",
            "enditemSnValidate":               "O",
            "escNotifyNew":                    null,
            "escNotifyWa":                     null,
            "escNotifyWca":                    null,
            "escNotifyWcl":                    null,
            "escNotifyWfl":                    null,
            "escOverdueNew":                   null,
            "escOverdueWa":                    null,
            "escOverdueWca":                   null,
            "escOverdueWcl":                   null,
            "escOverdueWfl":                   null,
            "factryCdValidate":                "O",
            "fillCaWca":                       "F",
            "fillCatNew":                      "F",
            "fillCcWca":                       "F",
            "fillPcNew":                        "F",
            "flwAssignmnt":                    null,
            "flwAssignmntCc":                  null,
            "forceCaDateIdentified":           "F",
            "forceCaDateReq":                  "F",
            "forceCaSummary":                  "F",
            "forceCostOfQuality":              "F",
            "forceDateActionDue":              "F",
            "forceInspectQty":                 "F",
            "forceLotQty":                     "F",
            "forceNcQty":                      "F",
            "forceProcessDis":                 null,
            "forceReassignCommentValue":       false,
            "forceReverseCommentValue":        false,
            "frcCmpltCaPop":                   "F",
            "frcCmpltDisPop":                  "F",
            "frcCmpltFlwPop":                  "F",
            "frcCmpltIdnPop":                  "F",
            "frcDsplyCaPop":                   "F",
            "frcDsplyDisPop":                  "F",
            "frcDsplyFlwPop":                  "F",
            "frcDsplyIdnPop":                  "F",
            "ignorePredecessor":               "F",
            "limitReassignToAuthorValue":      false,
            "locationValidate":                "O",
            "lockBuyerFld":                    "F",
            "lockCaLotQty":                    "F",
            "lockCaQtyInsp":                   "F",
            "lockCaQtyNc":                     "F",
            "lockCategoryFld":                 "F",
            "lockContractFld":                 "F",
            "lockCustomerNumber":              "F",
            "lockDateCreated":                 "F",
            "lockDefLocFld":                   "F",
            "lockHumanFactorCategory":         "F",
            "lockLocationFld":                 "F",
            "lockPlannerFld":                  "F",
            "lockPnFld":                       "F",
            "lockPoFld":                       "F",
            "lockPoLineFld":                   "F",
            "lockPriorityFld":                 "F",
            "lockProcessFld":                  "F",
            "lockProgramFld":                  "F",
            "lockProjectFld":                  "F",
            "lockSiteCode":                    "F",
            "lockSupplierFld":                 "F",
            "lockWorkCntrFld":                 "F",
            "lockWorkSupervisorFld":           "F",
            "lotNumValidate":                  "O",
            "manPartNumValidate":              "O",
            "mslLevelValidate":                "O",
            "mustCompleteAssignTo":            "F",
            "mustCompleteAssignToValue":       false,
            "mustEnterCaDesc":                 "N",
            "mustEnterCauseDesc":              "N",
            "mustEnterContainmentText":        "F",
            "mustEnterContainmentTextValue":   false,
            "mustEnterDiscrepancyDesc":        "N",
            "mustEnterEffectivenessText":      "F",
            "mustEnterEffectivenessTextValue": false,
            "mustEnterPaDesc":                 "N",
            "partCriticalityValidate":         "O",
            "plannerValidate":                 "O",
            "pnValidate":                      "O",
            "poNumberValidate":                "O",
            "printCaPopup":                    "F",
            "printDisPopup":                   "F",
            "printFlwPopup":                   "F",
            "printIdnPopup":                   "F",
            "priorityRatingValidate":          "N",
            "priorityValidate":                "O",
            "processValidate":                 "O",
            "productGroupValidate":            "O",
            "productSubGroupValidate":         "O",
            "programValidate":                 "O",
            "projectValidate":                 "O",
            "promptDateExtendedComment":       false,
            "quantityValidate":                "O",
            "reasCmntPrmptValue":              false,
            "reqFollowupComment":              "N",
            "reqFollowupCommentTask":          "N",
            "requireCanumber":                 "N",
            "requireDateExtendedComment":      false,
            "resetEscIfReassignValue":         true,
            "restrictClsValue":                false,
            "restrictTaskCompletion":          "F",
            "restrictTaskCompletionValue":     false,
            //revDate: 1541366198000,
            //revDateText: "11/05/2018 03:16:38 am",
            "rvrsCmntPrmptValue":              false,
            "salesOrdLineNumValidate":         "O",
            "salesOrdNumValidate":             "O",
            "siteCodeValidate":                "O",
            "snValidate":                      "O",
            "subtierSupplierValidate":         "N",
            "supplierPartValidate":            "O",
            "type":                            "",
            "typeCaPopup":                     0,
            "typeDesc":                        null,
            "typeDisPopup":                    0,
            "typeFlwPopup":                    0,
            "typeIdnPopup":                    0,
            "typeOrder":                       null,
            //typeRev: 1,
            "typeStyle":                       "S",
            "useCaToCa":                       "F",
            "useCaToCategory":                 "F",
            "useCaToCc":                       "F",
            "useCaToDefectLocation":           "F",
            "useCaToProcess":                  "F",
            "useCaToStdText":                  "F",
            "useCaTypeToFactory":              "F",
            "useDateResponseReceivedValue":    false,
            "useProjectToProgram":             "F",
            "useLocationFactoryRel":           "F",
            "useLocationWorkCenterRel":        "F",
            "useRiskAssessment":               "F",
            "useRiskAssessmentValue":          false,
            "validateFracasIdentifier":        "O",
            "validateHumanFactorCategory":     "O",
            "waitClsAssignmnt":                null,
            "waitClsAssignmntCc":              null,
            "wcValidate":                      "O",
            "wcaAssignmnt":                    null,
            "wcaAssignmntCc":                  null,
            //whoModified: this.userData.loginId,
            "woValidate":                      "O",
            "workSupervisorValidate":          "O",
            'ownerValidate':                   'O',
            "caTypeExt":                       {
                'notiTempltWarnUser':      'Default CA Escalation Template',
                'notiTempltEscalation':    'Default CA Escalation Template',
                'notiTempltAssigned':      'Default CA Escalation Template',
                'notiTempltApproved':      'Default CA Escalation Template',
                'notiTempltTaskCompleted': 'Default CA Escalation Template',
                'notiTempltReassigned':    'Default CA Notification Template',
                'useEmailForCa':           'T',
                'reqTaskActionDueDate':    'F',
                'statusForTaskEmail':      'P',
                'sendTaskEmailAssigned':   'T',
                'sendTaskEmailApproved':   'F',
                'sendTaskEmailPrior':      'F',
                'ownerValidate':           'O',
                "reqApprRejectReason":     "N",
                "reqApprRejectComment":    "N",
                "editOwnerWoReverseValue": false,
                "forceActionDueDate":      "F",
                'tabOptForContainmentAction': 'D'
            } ,
            "validateAssignedToDueDateWca": "F",
            "validateAssignedToDueDateWcaValue": false,
            "validateAssignedToDueDateWfl": "F",
            "validateAssignedToDueDateWflValue": false,
            "requireCommentOnDateExtended": "F",
            "customerNameValidate":          "O",
            "lockCustomerName":              "F",

        };
    }

	toggleHistory () {
        if (!this.domain.showHistory) {
            if (this.domain.currentSelectedRecord) {
                let params = {
                    "type":         this.domain.currentSelectedRecord.type,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.caTypeService.getCaTypeHistList(params).subscribe(data => {
                    if (data?.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;
                        this.domain.savedCurrentRecordIndex = this.domain.currentRecordIndex;
                        this.domain.savedCurrentSelectedRecord = this.domain.currentSelectedRecord;
                        this.domain.savedCaTypeGridOriginalData = this.domain.caTypeGridOriginalData;
                        this.domain.savedCaTypeGridData = this.domain.caTypeGridData;
                        this.domain.savedCaTypeGridResults = this.domain.caTypeGridResults;
                        this.domain.savedCaTypeFilterValue = this.domain.caTypeFilterValue;
                        this.domain.savedIsScreenReadOnly = this.domain.isScreenReadOnly;
                        let dateModifiedData = data?.caTypeHistList?.map(row => {
                            this.convertDataForUi(row);
                            return row;
                        });
                        this.domain.caTypeGridOriginalData = dateModifiedData;
                        this.domain.caTypeGridData = lodash.cloneDeep(dateModifiedData);
                        this.domain.currentRecordIndex = 0;

                        this.domain.currentSelectedRecord = this.domain.caTypeGridData[0];
                        this.domain.caTypeGridResults =lodash.cloneDeep(this.domain.caTypeGridData);
                        this.domain.caTypeFilterValue = "";
                        this.domain.isScreenReadOnly = true;
                        this.domain.dispatchEvent('CA_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.caTypeGridOriginalData = this.domain.savedCaTypeGridOriginalData;
            this.domain.caTypeGridData = this.domain.savedCaTypeGridData;
            this.domain.caTypeGridResults = this.domain.savedCaTypeGridResults;
            this.domain.caTypeFilterValue = this.domain.savedCaTypeFilterValue;
            this.domain.isScreenReadOnly = this.domain.savedIsScreenReadOnly;
            this.domain.dispatchEvent('CA_SHOW_HISTORY_CHANGED');
        }
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            const firstAttachment = this.domain.allAttachmentBarComponents[0];
            const currentSettings = firstAttachment.settings();
            this.domain.attachmentSettings = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.domain.currentSelectedRecord.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(this.domain.currentSelectedRecord.type,
                    null, null, "Type Comments", null)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.domain.attachmentSettings],
                firstAttachment.attachmentService,
                firstAttachment.lang()
            );
        }
    }

    // Validate all login IDs by calling validateAssignTo API
    async validateAllLoginIds(): Promise<boolean> {
        const loginIdFields = ['wcaAssignmnt', 'wcaAssignmntCc', 'flwAssignmnt', 'flwAssignmntCc', 'waitClsAssignmnt', 'waitClsAssignmntCc'];      
        for (let field of loginIdFields) {
            const loginId = this.domain.currentSelectedRecord[field];
            if (loginId && loginId.trim() !== '') {
                const isValid = await this.validateSingleLoginId(loginId);
                if (!isValid) {
                    return false;
                }
            }
        }
        return true;
    }

    // Validate a single login ID
    private validateSingleLoginId(loginId: string): Promise<boolean> {
        return new Promise((resolve) => {
            let params = {
                "loginId": loginId,
            };
            this.angularDataService.validateAssignToData(params, true).subscribe({
                next: (data) => {
                    resolve(!data.message);
                },
                error: (error) => {
                    resolve(false);
                }
            });
        });
    }
}

export class CaTypeUiConfigModule {}
