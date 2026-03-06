import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import BaseComponentController from "../../../baseComponent.controller";
import { TmSkillLevelDomain } from "./tmSkillLevel.domain";
import * as lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TmSkillLevelService } from "./tmSkillLevel.service";
import { TmParametersRequestDTO } from "src/sm_client/app/common/dataservice/dto/tmParametersRequestDTO.model";
import { TmParametersResponseDTO } from "src/sm_client/app/common/dataservice/dto/tmParametersResponseDTO.model";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { removeHeadAndBodyTagsFromHTML } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { TmSkillLevelSaveUpdateDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/tmSkillLevelSaveUpdateDeleteRequestDTO.model";
import { GInspSkillLevel } from "src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";

export interface DeleteOrReactivateEventPayload {
    isReactivating?: boolean;
    isDeleting?: boolean;
}

export class TmSkillLevelCommonController extends BaseComponentController {
    domain: TmSkillLevelDomain;
    angularDataService: AngularDataService;
    tmSkillLevelService: TmSkillLevelService;
    messageDialogBoxService: MessageDialogBoxService;
    userAcceptedAllWarnings: boolean;
    warningMessage: string;

    constructor(name: string, tmSkillLevelDomain: TmSkillLevelDomain, tipSharedServie: TipSharedService, tmSkillLevelService: TmSkillLevelService, protected router: Router) {
        super(name, tipSharedServie.angularDataService, tipSharedServie.navigationService, tmSkillLevelDomain, tipSharedServie, router);
        this.angularDataService = tipSharedServie.angularDataService;
        this.tmSkillLevelService = tmSkillLevelService;
        this.messageDialogBoxService = tipSharedServie.messageDialogBoxService;
    }

    onInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        if(lodash.isEmpty(this.domain.startMs)) {
            this.domain.startMs = this.angularDataService.getStartMs();
        };
        this.domain.allAttachmentBarComponents = [];
        this.getSetupParams();
    }

    getSetupParams(): void {
        let params: TmParametersRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.tmSkillLevelService.getTmParameters(params).subscribe(data =>{
            let response: TmParametersResponseDTO = data;
            if (response.message) {
                this.messageDialogBoxService.show(this.getVariMessage(response.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tmSetup = response.setup;
            }
        });
    }

    isTmSkillLevelViewOnly(): boolean {
        let isViewOnly = false;
        if (this.domain.isViewOnly() || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit 
            || this.domain.currentSelectedRecord.rstatus == 'I') {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    saveDataToDb (isDeleting?: boolean, isReactivating?: boolean): void {
        // TODO: Fix hlog usage - $log.info( "saveDataToDb" );
        if (this.domain.currentSelectedRecord && (isDeleting || isReactivating || this.validFrequency())) {
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.domain.currentSelectedRecord.commentText = removeHeadAndBodyTagsFromHTML(this.domain.currentSelectedRecord.commentText);
                this.domain.currentSelectedRecord.trainingText = removeHeadAndBodyTagsFromHTML(this.domain.currentSelectedRecord.trainingText);
                let params: TmSkillLevelSaveUpdateDeleteRequestDTO = {
                    "gInspSkillLevel":             this.domain.currentSelectedRecord,
                    "businessUnit":                this.domain.currentSelectedRecord.businessUnit,
                    "isCreating":                  ( this.domain.currentSelectedRecord.ginspSkillLevelPk != 0 && this.domain.currentSelectedRecord.ginspSkillLevelPk > 0 ) ? false : true,
                    "isUpdating":                  !isDeleting && this.domain.currentSelectedRecord.ginspSkillLevelPk > 0 ? true : false,
                    "isDeleting":                  isDeleting ? true : false,
                    "isReactivating":              isReactivating ? true : false,
                    "isAppicableProcModified":     this.domain.isGridDataModifiedApplicableGrid,
                    "isPreqReqSkillModified":      this.domain.isGridDataModifiedPreReqGrid,
                    "isCourseIdModified":          this.domain.isGridDataModifiedCourseTempGrid,
                    "tmSkillToProcList":           this.domain.applicableProcList,
                    "tmSkillToPrereqSkillList":    this.domain.preqSkillsReqList,
                    "tmSkillToCourseTemplateList": this.domain.courseTempList
                };
                params.userAcceptedWarnings = this.userAcceptedAllWarnings ? true : false;
                if ((params.isCreating || params.isUpdating) && !this.validateData()) {
                    return;
                }
                this.tmSkillLevelService.saveUpdateDeleteSkillLevelRecord(params).subscribe( data =>{
                    // TODO: Fix hlog usage - $log.info( "saveDataToDb, result: ", data );
                    let response: TmSkillLevelSaveUpdateDeleteRequestDTO = data;
                    if ( response.message ) {
                        this.handleValidationErrors(response.message);
                    } else {
                        this.updateDmWhereUsedList();
                        this.domain.clearFlags();
                        let index = -1;
                        if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
                            index = this.domain.originalGridData.findIndex(row => row.skillLevel == this.domain.currentSelectedRecord.skillLevel 
                                && row.revision == this.domain.currentSelectedRecord.revision && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
                        }
                        if (params.isUpdating && !params.isReactivating && !this.domain.retryDeletionAfterValidationFailure) {
                            if (index != -1) {
                                this.domain.originalGridData[index] = response.gInspSkillLevel;
                            }
                            this.domain.currentGridResults[this.domain.currentRecordIndex] = response.gInspSkillLevel;
                        } else if (params.isCreating) {
                            this.domain.originalGridData.push(response.gInspSkillLevel);
                            this.domain.currentGridResults.push(response.gInspSkillLevel);
                            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                        } else if (params.isDeleting || params.isReactivating || this.domain.retryDeletionAfterValidationFailure) {
                            let deleteOrReactivateEventPayload: DeleteOrReactivateEventPayload = {
    isReactivating: params.isReactivating,
                                isDeleting: params.isDeleting
                            };
                            
                            this.domain.dispatchEvent('DATA_DELETED_OR_REACTIVATED', deleteOrReactivateEventPayload);
                            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
                            this.domain.retryDeletionAfterValidationFailure = false;

                            if (this.domain.originalGridData.length == 0) {
                                this.setRecord(null);
                                this.navigate(['/app/trainingmanagement/tmskilllevel/tmskilllevelquery']);
                            }

                            return;
                        }
                        this.userAcceptedAllWarnings = false;
                        this.setRecord(response.gInspSkillLevel);
                    }
                    this.domain.retryDeletionAfterValidationFailure = false;
                });
            });
        }
    }

    validateGridData(): boolean {
        let valid = true;
        if (!this.domain.applicableProcList.every(item => item.appProcedure && item.appProcedure != undefined && item.appProcedure != "")
            || !this.domain.preqSkillsReqList.every(item => item.prereqSkill && item.prereqSkill != undefined && item.prereqSkill != "")
            || !this.domain.courseTempList.every(item => item.courseId && item.courseId != undefined && item.courseId != "") ) {
            valid = false;
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_VALID_NON_NULL_VALUES_IN_GRID"), MESSAGE_DIALOG_BOX.OK);
        }
        return valid;
    }

    handleValidationErrors(message: string): void {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
        } else {
            let savedDataWarningMsgs: string[] = [];
            this.userAcceptedAllWarnings = false;

            let errors: any[] = JSON.parse(message);
            let validData: boolean = true;
            let str: string = "";
            let errorMsg: string = "";
            for (let i = 0; i < errors.length; i++) {
                if (errors[i].validationType == 'V' || errors[i].validationType == 'N') {
                    validData = false;
                    let element: string = this.getElementByBindValueForValidationOnly(errors[i].fieldName);

                    // element.drawRedBorder = true;
                    str = this.getVariMessage("ENTER_VALID_VARIABLE");
                    errorMsg += str.replace("%1%", element) + '\n';
                    // if (this.focusId == "") {
                    //     this.focusId = errors[i].fieldName;
                    // }
                } else {
                    savedDataWarningMsgs.push( errors[i].fieldName );
                }
            }

            if (!validData) {
                // If there are Errors, user cannot continue.
                savedDataWarningMsgs = [];
                this.messageDialogBoxService.show(this.getVariMessage(errorMsg), MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
                if (savedDataWarningMsgs && savedDataWarningMsgs.length) {
                    this.showNextWarningMessage(savedDataWarningMsgs);
                }
            }
        }
    }

    getElementByBindValueForValidationOnly(bindValue: string): string {
        if (bindValue == "trainingType") {
            return this.getVariMessage("TRAINING_TYPE");
        }
        if (bindValue == "skillClassification") {
            return this.getVariMessage("SKILL_CLASSIFICATION");
        }
        return "";
    }

    showNextWarningMessage(savedDataWarningMsgs: string[]): void {
        if (savedDataWarningMsgs.length) {
            let fieldName: string = savedDataWarningMsgs.pop();
            let errorMsg: string = this.getVariMessage("YES_NO_VARIABLE");
            errorMsg = errorMsg.replace("%1%", this.getElementByBindValueForValidationOnly(fieldName));
            this.messageDialogBoxService.show(this.getVariMessage(errorMsg), MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        this.showNextWarningMessage(savedDataWarningMsgs);
                    }
                });
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveDataToDb();
        }
    }

    cancelEdit (): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.dataChanged = false;
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalRecord);
            this.domain.currentGridResults[this.domain.currentRecordIndex] = lodash.cloneDeep(this.domain.originalRecord);
            this.domain.currentSelectedRecord.isAttachmentRevised = "F";
            this.domain.currentSelectedRecord.isCommentTextRevised = "F";
            this.domain.currentSelectedRecord.isTrainingTextRevised = "F";
            if (this.domain.retryDeletionAfterValidationFailure == true) {
                this.domain.currentSelectedRecord.rstatus = 'I';
                this.domain.originalGridData[this.domain.getCurrentRecordIndex()].rstatus = 'I';
                this.domain.retryDeletionAfterValidationFailure = false;
                this.domain.setRecordEdited(false);
            }
            this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
        });
    }

    validateData(): boolean {
        let isValid: boolean = true;
        this.warningMessage = "";
        if (!this.domain.currentSelectedRecord.skillLevel) {
            this.warningMessage = this.getVariMessage("PLEASE_ENTER_SKILL_LEVEL");
        } else if ((this.domain.tmSetup && this.domain.tmSetup.trainingTypeValidate == 'V' ) && !this.domain.currentSelectedRecord.trainingType) {
            this.warningMessage = this.getVariMessage("PLEASE_ENTER_TRAINING_TYPE");
        } else if ((this.domain.tmSetup && this.domain.tmSetup.skillClassValidate == 'V' ) && !this.domain.currentSelectedRecord.skillClass) {
            this.warningMessage = this.getVariMessage("PLEASE_ENTER_SKILL_CLASSIFICATION");
        }

        if (!this.validateGridData()) {
            isValid = false;
        }

        if (this.warningMessage) {
            isValid = false;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            if (this.domain.currentSelectedRecord.rstatus == 'I') {
                this.domain.retryDeletionAfterValidationFailure = true;
                this.domain.currentSelectedRecord.rstatus = 'A';
                this.domain.setRecordEdited(true);
                this.navigate(['/app/trainingmanagement/tmskilllevel/tmskillleveltraining']);
            }
        }
        return isValid;
    }

    setRecord ( record: GInspSkillLevel ): void {
        this.domain.setCurrentSelectedRecord(record);
        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }

    checkIfUnsavedDataAvailable(): boolean {
        if (this.domain.dataChanged) {
            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    updateDmWhereUsedList(): void {
        let dmAttachmentBarComponents = [];
        if (this.domain.commentTextAttachComponent && this.domain.commentAttachmentSetting) {
            dmAttachmentBarComponents.push(this.domain.commentTextAttachComponent);
            const commentSettings = this.domain.commentTextAttachComponent.settings();
            this.domain.commentAttachmentSetting = {
                ...commentSettings,
                prevAttachGrp: commentSettings.attachmentGrp,
                attachmentGrp: this.domain.currentSelectedRecord.attachmentGrp,
                whereUsedModule: "TM",
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null,
                    this.domain.currentSelectedRecord.skillLevel, null, "Skill Level Comments", null)
            };
        }
        if (this.domain.trainingCommentAttachmentComponet && this.domain.trainingCommentAttachmentSetting) {
            dmAttachmentBarComponents.push(this.domain.trainingCommentAttachmentComponet);
            const trainingSettings = this.domain.trainingCommentAttachmentComponet.settings();
            this.domain.trainingCommentAttachmentSetting = {
                ...trainingSettings,
                prevAttachGrp: trainingSettings.attachmentGrp,
                attachmentGrp: this.domain.currentSelectedRecord.attachmentGrp2,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null,
                    this.domain.currentSelectedRecord.skillLevel, null, "Skill Level Training Comments", null)
            };
        }

        // Build settings array
        let dmAttachmentSettings: TipAttachmentSettings[] = [];
        if (this.domain.commentTextAttachComponent && this.domain.commentAttachmentSetting) {
            dmAttachmentSettings.push(this.domain.commentAttachmentSetting);
        }
        if (this.domain.trainingCommentAttachmentComponet && this.domain.trainingCommentAttachmentSetting) {
            dmAttachmentSettings.push(this.domain.trainingCommentAttachmentSetting);
        }

        // Use new method with settings directly (avoids timing issues)
        if (dmAttachmentBarComponents.length > 0) {
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                dmAttachmentSettings,
                dmAttachmentBarComponents[0].attachmentService,
                dmAttachmentBarComponents[0].lang()
            );
        }
    }

    validFrequency(): boolean {
        this.domain.currentSelectedRecord.frequency = this.domain.currentSelectedRecord.frequency ? Number(this.domain.currentSelectedRecord.frequency) : this.domain.currentSelectedRecord.frequency;
        if(this.domain.currentSelectedRecord.frequencyType != 'N' && !this.domain.currentSelectedRecord.frequency) {
             this.tipSharedService.messageDialogBoxService.show('PLEASE_ENTER_A_FREQUENCY', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => { 
                setTimeout(() => {
                    this.doFocus('tmSkillLevelDetail17');
                }, 100);
            });
            return false;
        }
        return true;
    }
}