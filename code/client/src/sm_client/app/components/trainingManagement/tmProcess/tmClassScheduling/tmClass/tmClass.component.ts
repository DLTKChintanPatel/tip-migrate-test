'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { TmClassSchedulingCommonController } from '../tmClassSchedulingCommon.controller';
import { TmClassScheduleRecord, TmClassSchedulingDomain } from '../tmClassSchedulingAngular.domain';
import { TmClassSchedulingService } from '../tmClassScheduling.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmClassService } from './tmClass.service';
import { DOMAIN_EVENT_TYPES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TmSchedulingDTO } from 'src/sm_client/app/common/dataservice/dto/tmSchedulingDTO.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { CourseTemplateFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/courseTemplateFindForm/courseTemplateFindForm.component';
import { PersonnelIdFindFormComponent, PersonnelIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import dxHtmlEditor, { Properties } from 'devextreme/ui/html_editor';
import { AttachmentCopyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { TmCourseTemplates } from 'src/sm_client/app/common/dataservice/domain/tmCourseTemplates.model';
import { FindFormInspectionSkillLevelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormInspectionSkillLevelRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TmCourseTemplateListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/TmCourseTemplateListResponseDTO.model';
import { TmCourseTemplateListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/TmCourseTemplateListRequestDTO.model';
import { FindFormSkillLevelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormSkillLevelRequestDTO.model';
import { UpdatePersonnelToSkillRecordsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updatePersonnelToSkillRecordsRequestDTO.model';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';

interface TmClassRecord extends TmClassScheduleRecord {
    isClassPurposeRevised?: string;
    isInstCommentsRevised?: string;
}
@Component({
    selector: 'tm-class',
    templateUrl: './tmClass.html'
})
export class TmClassComponent extends TmClassSchedulingCommonController implements OnInit, OnDestroy, AfterViewInit {
    record: TmClassRecord;
    scheduleList: TmSchedulingDTO[];
    courseTemplateData: TmCourseTemplates;
    skillLevelData: GInspSkillLevel;
    durationTypeList: string[];
    reasonModified: string;
    disableCourseId: boolean;
    useTemplate: boolean;

    classPurposeAttachSettings: TipAttachmentSettings;
    instructorCommentsAttachSettings: TipAttachmentSettings;
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    courseTemplateFindForm = new LazyLoadedChildHelper<CourseTemplateFindFormComponent>();
    personnelIdFindForm = new LazyLoadedChildHelper<PersonnelIdFindFormComponent>();
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }
    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(e: SkillLevelFindFormComponent) {
        this.skillLevelFindForm.componentSetter(e);
    }
    @ViewChild(CourseTemplateFindFormComponent) set courseTemplateFindFormInit(e: CourseTemplateFindFormComponent) {
        this.courseTemplateFindForm.componentSetter(e);
    }
    @ViewChild(PersonnelIdFindFormComponent) set personnelIdFindFormInit(e: PersonnelIdFindFormComponent) {
        this.personnelIdFindForm.componentSetter(e);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild("classPurposeContainer") classPurposeContainer: DxHtmlEditorComponent;
    @ViewChild("instructorCommentsContainer") instructorCommentsContainer: DxHtmlEditorComponent;
    @ViewChild("classPurposeAttachment") classPurposeAttachment: TipAttachmentBarComponent;
    @ViewChild("instructorCommentsAttachment") instructorCommentsAttachment: TipAttachmentBarComponent;
    
    constructor(public tmClassService: TmClassService, tmClassSchedulingService: TmClassSchedulingService, tmClassSchedulingDomain: TmClassSchedulingDomain, tipSharedService: TipSharedService) {
        super('tmClass', tmClassSchedulingDomain, tmClassSchedulingService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.initializeAttachmentSetting();
        this.disableCourseId = false;

        this.record = {};
        if (this.domain.currentSelectedRecord) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.disableCourseId = (this.record.courseId && this.record.courseId != null) ? true : false;
            this.convertDate(this.record);
            this.loadAttachmentsAndMemoText();
        }

        this.scheduleList = this.record.tmSchedulingDTO;

        this.getTrainingMethodList();
        this.getRoomSetupList();
        this.getFollowupFrequencyList();
        this.durationTypeList = [ "H", "D", "W", "M", "Y" ];
        this.getSkillLevelList();

        // $scope.$on('RECORD_CHANGED', function (): void {
        //     this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        //     this.disableCourseId = (this.record.courseId && this.record.courseId != null) ? true : false;
        //     this.convertDate(this.record);
        //     this.loadAttachmentsAndMemoText();
        // });
        // $scope.$on('SAVE_DATA', async function (): void {
        //     this.saveData(this.record);
        // });

        // $scope.$on('ERROR_ON_SAVE', function (event, arg) {
        //     this.warningMessage = this.vari[0][arg];
        // });

        // $scope.$on('CANCEL_DATA', function (): void {
        //     this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalRecord);
        //     this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        //     this.disableCourseId = (this.record.courseId && this.record.courseId != null) ? true : false;
        //     this.convertDate(this.record);
        //     this.loadAttachmentsAndMemoText();
        // });
        // $scope.$on('CREATE_DATA', function (): void {

        // });
        // $scope.$on('DELETE_DATA', function (): void {
        //     this.$state.go("app.trainingmanagement.tmclassscheduling.classschedulinglist");
        // });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setEditorConfigForClassPurpose();
        this.setEditorConfigForRemarks();
    }

    isTmClassReadOnly(): boolean {
        let readOnly: boolean = false;
        if (this.isScreenReadOnly()) {
            readOnly = true;
        } else if (this.domain.tmPwadmin.personnelAccess == 0 && !this.domain.newRecord) {
            if (isNullOrEmpty(this.userData.personnelId) || isNullOrEmpty(this.domain.currentSelectedRecord.instructorId)) {
                readOnly = true;
            } else if (this.userData.personnelId.toUpperCase() != this.domain.currentSelectedRecord.instructorId.toUpperCase()) {
                readOnly = true;
            }
        } else if (this.domain.tmPwadmin.personnelAccess == 1 && !this.domain.newRecord) {
            let deptNumMatch: boolean = false;
            this.domain.deptNumList.forEach(deptNum => {
                deptNumMatch = (deptNum == this.userData.deptResp ? true : deptNumMatch);
            });
            readOnly = !deptNumMatch;
        }
        return readOnly;
    }

    initializeAttachmentSetting(): void {
        this.classPurposeAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "TM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.classPurposeAttachSettings);

        this.instructorCommentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "TM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.instructorCommentsAttachSettings);

        this.domain.allAttachmentBars = [
            this.classPurposeAttachment,
            this.instructorCommentsAttachment
        ];
    }

    getSkillLevelList(): void {
        if (!this.domain.skillLevelList || !this.domain.skillLevelList.length) {
            this.domain.skillLevelList = [];

            let params: FindFormInspectionSkillLevelRequestDTO = {};
            params.businessUnit = this.userData.businessUnit;

            this.angularDataService.getInspectionSkillLevelList(params).subscribe(data => {
                $log.info("getSkillLevelList result: ", data);
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.skillLevelList = data.gInspSkillLevel;
                }
            });
        }
    }

    getTrainingMethodList(): void {
        this.tmClassService.getTmTrainingMethodList({ "businessUnit": this.userData.businessUnit }).subscribe(data => {
            this.domain.trainingMethodList = data.trainingMethodList.map(item => item.trainingMethod) || [];
            this.domain.trainingMethodList.sort();
        });
    }

    getRoomSetupList(): void {
        this.tmClassService.getTmRoomSetupList({ "businessUnit": this.userData.businessUnit }).subscribe(data => {
            this.domain.roomSetupList = data.roomSetupList.map(item => item.roomSetup) || [];
            this.domain.roomSetupList.sort();
        });
    }

    getFollowupFrequencyList(): void {
        this.tmClassService.getTmSurveyFollowUpFreqList({ "businessUnit": this.userData.businessUnit }).subscribe(data => {
            this.domain.followUpFrequencyList = data.surveyFollowUpList.map(item => item.surveyFreq) || [];
            this.domain.followUpFrequencyList.sort();
        });
    }

    loadAttachmentsAndMemoText(): void {
        this.classPurposeAttachSettings.attachmentGrp = this.record ? this.record.attachmentGrp : 0;
        this.classPurposeAttachSettings.isViewOnly = this.isTmClassReadOnly();
        this.instructorCommentsAttachSettings.attachmentGrp = this.record ? this.record.attachmentGrp2 : 0;
        this.instructorCommentsAttachSettings.isViewOnly = this.isTmClassReadOnly();
        //// $("#classPurpose").attr("contenteditable", !this.isScreenReadOnly());
        //// $("#instructorComments").attr("contenteditable", !this.isScreenReadOnly());
        //// $("#classPurpose").html(this.record.classPurpose);
        //// $("#instructorComments").html(this.record.instructorComments);
        if (this.record.tcMtsn > 0 && !this.record.classPurpose) {
            this.loadClassPurpose(this.record);
        }
        if (this.record.tiMtsn > 0 && !this.record.instructorComments) {
            this.loadInstCommnets(this.record);
        }
    }

    canEditInstructor(): boolean {
        let canEdit: boolean = false;

        if (this.domain.tmPwadmin && this.domain.tmPwadmin.editInstructorInfo == 'T') {
            canEdit = true;
        }

        return canEdit;
    }

    canViewInstructorDetails(): boolean {
        let canView: boolean = false;

        if (this.domain.tmPwadmin && (this.domain.tmPwadmin.editInstructorInfo == 'T' || this.userData.personnelId == this.record.instructorId)) {
            canView = true;
        }

        return canView;
    }

    loadClassPurpose(record: TmClassRecord): void {
        if (record.tcMtsn && record.tcMtsn > 0 ) {
            let params: MemoRequestDTO = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = record.tcMtsn;
            params.businessUnit = record.businessUnit;
            this.tmClassService.getMemoText(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord.classPurpose = data.memoHtml;
                    this.record.classPurpose = data.memoHtml;
                    $("#classPurpose").html(data.memoHtml);
                }
            });
        } else {
            $("#classPurpose").html("");
            this.domain.currentSelectedRecord.classPurpose = "";
            this.record.classPurpose = "";
        }
        this.domain.originalRecord.classPurpose = this.record.classPurpose;
    }

    loadInstCommnets(record: TmClassRecord): void {
        if (record.tiMtsn && record.tiMtsn > 0 ) {
            let params: MemoRequestDTO = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = record.tiMtsn;
            params.businessUnit = record.businessUnit;
            this.tmClassService.getMemoText(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord.instructorComments = data.memoHtml;
                    this.record.instructorComments = data.memoHtml;
                    $("#instructorComments").html(data.memoHtml);
                }
            });
        } else {
            $("#instructorComments").html("");
            this.domain.currentSelectedRecord.instructorComments = "";
            this.record.instructorComments = "";
        }
        this.domain.originalRecord.instructorComments = this.record.instructorComments;
    }

    // openLoginIdForm(contact): void {
    //     this.loginIdFindForm.loadComponent().then(element => {
    //         element.showFindForm();
    //     });
    // }

    // loginIdFindFormGridClickOK(selectedRows: LoginIdFindFormEvent): void {
    //     if (selectedRows && selectedRows[0].loginId) {
    //         if (this.contactLoginFind == "primary") {
    //             this.record.primaryLocationContact = selectedRows[0].loginId;
    //         }
    //         if (this.contactLoginFind == "secondary") {
    //             this.record.secondaryLocationContact = selectedRows[0].loginId;
    //         }
    //         if (this.contactLoginFind == "alternate") {
    //             this.record.alternateLocationContact = selectedRows[0].loginId;
    //         }
    //     }
    // }

    async onCourseIdChange(): Promise<void> {
        this.useTemplate = true;
        if (await this.validCourseId()) {
            await this.askToUseTemplate();
        }
    }

    classPurposeAttachmentSaveEvent(attachmentGrp: number): void {
        $log.info("classPurposeAttachments: ", attachmentGrp);
        this.record.attachmentGrp = attachmentGrp;
        this.valChanged();
    }

    classPurposeChanged(): void {
        this.record.isClassPurposeRevised = 'T';
        //// this.record.classPurpose = this.classPurpose;
        this.valChanged();
    }

    instructorCommentsAttachmentSaveEvent(attachmentGrp: number): void {
        $log.info("instructorCommentsAttachments: ", attachmentGrp);
        this.record.attachmentGrp2 = attachmentGrp;
        this.valChanged();
    }

    instructorCommentsChanged(): void {
        this.record.isInstCommentsRevised = 'T';
        //// this.record.instructorComments = this.instructorComments;
        this.valChanged();
    }

    valChanged (): void {
        if (!isNullOrEmpty(this.record.dateCompleted)
            && this.record.updatePersonnelToSkillRel == 'T'
            && this.domain.saveDataDisable) {
            this.uncheckAndShowWarningForUpdatePersonnelToSkillRel();
        }
        this.domain.recordIsEdited();
    }

    openSkillLevelFindFormModal(): void {
        this.skillLevelFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    skillLevelFindFormGridClickOK(selectedRows: SkillLevelFindFormEvent): void {
        if (selectedRows && selectedRows[0]) {
            this.skillLevelData = selectedRows[0];
            this.record.skillLevel = selectedRows[0].skillLevel;
            this.record.skillDesc = selectedRows[0].skillDesc;
            this.valChanged();
        }
    }

    openCourseTemplateFindFormModal(): void {
        this.courseTemplateFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    courseTemplateFindFormGridClickOK(selectedRows: TmCourseTemplates[]): void {
        if (selectedRows && selectedRows[0]) {
            this.record.courseId = selectedRows[0].courseId;
            this.valChanged();
            this.onCourseIdChange();
        }
    }

    async validCourseId(): Promise<boolean> {
        if (!this.record.tmTrainingClassPk || (this.record.tmTrainingClassPk && this.record.courseId != this.domain.currentSelectedRecord.courseId)) {
            let params: TmCourseTemplateListRequestDTO = {
                "courseId":     this.record.courseId,
                "businessUnit": this.userData.businessUnit
            };
            let courseTemplate: TmCourseTemplateListResponseDTO = await firstValueFrom(this.angularDataService.getTmCourseTemplateList(params));
            if (courseTemplate && courseTemplate.message) {
                this.showMessageBox(courseTemplate.message, MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                let courseTemplateListGridData: TmCourseTemplates[] = courseTemplate.tmCourseTemplateList;
                if (courseTemplateListGridData && courseTemplateListGridData.length == 1) {
                    this.courseTemplateData = courseTemplateListGridData[0];
                    return true;
                } else {
                    this.showMessageBox('ENTER_VALID_COURSE_ID', MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
            }
        } else {
            this.useTemplate = false;
            return true;
        }
    }

    async askToUseTemplate(): Promise<void> {
        ////Skip the step if course id is not changed
        if (this.useTemplate) {
            this.showMessageBox('DO_YOU_LIKE_TO_USE_COURSE_TEMPLATE', MESSAGE_DIALOG_BOX.YESNOCANCEL).then(async res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.record.trainingClassDesc = this.domain.currentSelectedRecord.trainingClassDesc;
                    this.record.courseId = this.courseTemplateData.courseId;
                    this.record.courseDesc = this.courseTemplateData.courseDesc;
                    this.record.skillLevel = this.courseTemplateData.skillLevel;
                    this.record.courseDurationType = this.courseTemplateData.courseDurationType;
                    this.record.courseDuration = this.courseTemplateData.courseDuration;
                    this.record.trainingMethod = this.courseTemplateData.trainingMethod;
                    this.record.roomSetup = this.courseTemplateData.roomSetup;
                    this.record.trainingLocation = this.courseTemplateData.trainingLocation;
                    this.record.instructorId = this.courseTemplateData.instructorId;
                    this.record.startTime = this.courseTemplateData.startTime;
                    this.record.endTime = this.courseTemplateData.endTime;
                    this.record.minAttendees = this.courseTemplateData.minAttendees;
                    this.record.maxAttendees = this.courseTemplateData.maxAttendees;
                    this.record.surveyReq = this.courseTemplateData.surveyReq;
                    this.record.followupSurveyReq = this.courseTemplateData.followupSurveyReq;
                    this.record.surveyFreq = this.courseTemplateData.surveyFreq;
                    this.record.courseBudget = this.courseTemplateData.courseBudget;
                    this.record.budgetApproved = this.courseTemplateData.budgetApproved;
                    this.record.actualCost = this.courseTemplateData.actualCost;
                    this.record.testingReq = this.courseTemplateData.testingReq;
                    this.record.gradeReq = this.courseTemplateData.gradeReq;
                    this.record.certificateReq = this.courseTemplateData.certificateReq;
                    this.record.refresherCourseOnly = this.courseTemplateData.refresherCourseOnly;
                    this.record.gradeParams = this.courseTemplateData.gradeParams;
                    if (this.courseTemplateData.attachmentGrp) {
                        let attachmentGroup: number = await this.copyAttachmentGroup(this.courseTemplateData.attachmentGrp);
                        if (attachmentGroup) {
                            this.record.attachmentGrp = attachmentGroup;
                            this.classPurposeAttachSettings.attachmentGrp = attachmentGroup;
                        }
                    }
                    if (this.courseTemplateData.ctMtsn) {
                        let classPurpose: string = await this.getMemoText(this.courseTemplateData.ctMtsn, this.courseTemplateData.businessUnit);
                        if (classPurpose) {
                            this.record.classPurpose = classPurpose;
                            $("#classPurpose").html(classPurpose);
                            this.record.isClassPurposeRevised = 'T';
                        }
                    }
                } else if (res == MESSAGE_DIALOG_BOX.NO) {
                    this.record.courseId = this.courseTemplateData.courseId;
                    this.record.trainingClassDesc = this.domain.currentSelectedRecord.trainingClassDesc;
                }
            });
        }
    }

    async copyAttachmentGroup(attachmentGrp: number): Promise<number> {
        let copyToAttachmentDTO: AttachmentRequestDTO = {
            "moduleType":    this.classPurposeAttachSettings.moduleType,
            "rStatus":       "A",
            "businessUnit":  this.classPurposeAttachSettings.businessUnit,
            "attachmentGrp": 0
        };
        let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
            "copyFromAttachmentDTO": {},
            "copyToAttachmentDTO":   copyToAttachmentDTO
        };
        copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.classPurposeAttachSettings.moduleType;
        copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
        copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.classPurposeAttachSettings.businessUnit;
        copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = attachmentGrp;

        let data: number = await firstValueFrom(this.angularDataService.copyAttachments(copyAttachmentsDTO));
        return data ? data : 0;
    }

    async getMemoText(mtsn: number, businessUnit: string): Promise<string> {
        let params: MemoRequestDTO = {};
        params.moduleType = "TM";
        params.rStatus = "A";
        params.mtsn = mtsn;
        params.businessUnit = businessUnit;
        return await firstValueFrom(this.tmClassService.getMemoText(params)).then(data => data.memoHtml);
    }

    openPersonnelIdFindFormModal(): void {
        this.personnelIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    personnelIdFindFormGridClickOK(selectedRows: PersonnelIdFindFormEvent): void {
        if (selectedRows && selectedRows[0]) {
            this.record.instructorId = selectedRows[0].personnelId;
            this.valChanged();
        }
    }

    clearData(): void {
        this.showMessageBox('CLEARING_THE_FORM_WILL_ABANDON_YOUR_CHANGES_ARE_YOU_SURE_YOU_WANT_TO_CLEAR_THE_FORM', MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.record = {};
                this.record.revision = this.domain.originalRecord.revision;
                this.record.dateModified = this.domain.originalRecord.dateModified;
                this.record.whoModified = this.domain.originalRecord.whoModified;
                //// this.classPurpose = "";
                //// this.instructorComments = "";
                this.disableCourseId = false;
            }
        });
    }

    setEditorConfigForClassPurpose(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance: dxHtmlEditor = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.classPurposeChanged();
                }
            });
        };
        setHtmlConfigToComponent(this.classPurposeContainer, editorConfig);
    }

    setEditorConfigForRemarks(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance: dxHtmlEditor = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.instructorCommentsChanged();
                }
            });
        };
        setHtmlConfigToComponent(this.instructorCommentsContainer, editorConfig);
    }

    applyClicked(): void {
        let message: string = "APPLY_UPDATE_PERSONNEL_TO_SKILL_RELATION_RECORDS_WARN_MESSAGE_NO_TEST";
        if (this.skillLevelData && this.skillLevelData.testingReq == 'T') {
            message = "APPLY_UPDATE_PERSONNEL_TO_SKILL_RELATION_RECORDS_WARN_MESSAGE";
        }
        this.showMessageBox(message, MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                if (this.skillLevelData && this.skillLevelData.testingReq != 'T') {
                    //// see if class members who were Present also have
                    let prob: boolean = false;
                    for (let item of this.scheduleList) {
                        if (item.attendance == 'P' && !item.dateClassTaken) {
                            prob = true;
                            break;
                        }
                    }
                    if (prob) {
                        this.showMessageBox("ATTENDEE_NO_DATE_TAKEN", MESSAGE_DIALOG_BOX.OKCANCEL).then(res => {
                            if (res == MESSAGE_DIALOG_BOX.OK) {
                                this.showReasonForRevision();
                            }
                        });
                    } else {
                        this.showReasonForRevision();
                    }
                } else {
                    this.showReasonForRevision();
                }
            }
        });
    }

    showReasonForRevision(): void {
        this.reasonModified = this.getVariMessage("SYSTEM_UPDATED_FROM_CLASS_SCHEDULING_SCREEN");
        showModal('#reasonForRevisionId');
    }

    reasonForRevisionOkClick(): void {
        let params:UpdatePersonnelToSkillRecordsRequestDTO = {
            "tmClassScheduleDTO": this.domain.currentSelectedRecord as TmSchedulingDTO,
            "businessUnit":       this.domain.currentSelectedRecord.businessUnit,
            "reasonModified":     this.reasonModified
        };

        this.tmClassService.applyUpdatePersonnelToSkillRelationRecords(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else if (data.failedToUpdatePersonnelIdList && data.failedToUpdatePersonnelIdList.length > 0) {
                let message: string = this.getVariMessage("FOLLOWING_PERSONNEL_IDS_NOT_UPDATED");
                message = message.replace('%1%', this.getFailedPersonnelIds(data.failedToUpdatePersonnelIdList));
                this.showMessageBox(message, MESSAGE_DIALOG_BOX.OK);
            }

            if (!data.message && data.tmClassScheduleDTO) {
                let oldIndex: number = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                this.domain.currentSelectedRecord = data.tmClassScheduleDTO;
                this.domain.originalGridData[oldIndex] = data.tmClassScheduleDTO;
                this.domain.currentGridResults[this.domain.currentRecordIndex] = data.tmClassScheduleDTO;
                this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
            }
        });
    }

    getFailedPersonnelIds(personnelIdList: string[]): string {
        let failedPersonnelIds: string  = '' + personnelIdList[0];
        for (let i: number = 1; i < personnelIdList.length; i++) {
            failedPersonnelIds += (', ' + personnelIdList[i]);
        }
        return failedPersonnelIds;
    }

    isApplyButtonDisable(): boolean {
        return (this.isTmClassReadOnly()
            || this.record.updatePersonnelToSkillRel == 'F'
            || !this.domain.saveDataDisable
            || (this.record.testingReq == 'F' && this.skillLevelData && this.skillLevelData.testingReq == 'T')
       );
    }

    isUpdatePersonnelToSkillRelDisable(): boolean {
        let personnelToSkillRelScreenAccess: any = this.userData?.menuAccessMap?.TMfrmGEmpToInspSkills571;
        this.skillLevelData = this.domain.skillLevelList.find(item => {
            return item.skillLevel == this.record.skillLevel;
        });
        return this.isTmClassReadOnly()
            || isNullOrEmpty(personnelToSkillRelScreenAccess)
            || personnelToSkillRelScreenAccess.accessType != 'E'
            || (this.record.testingReq == 'F' && this.skillLevelData && this.skillLevelData.testingReq == 'T');
    }

    uncheckAndShowWarningForUpdatePersonnelToSkillRel(): void {
        this.record.updatePersonnelToSkillRel = 'F';
        this.showMessageBox('MAKING_CHANGES_TO_A_CLASS_WHICH_HAS_UPDATE_PERSONNEL_TO_SKILL_RELATION_RECORDS_APPLIED', MESSAGE_DIALOG_BOX.OK);
    }

    drilldownInstructorId(): void {
        this.showInfoDrilldownFrom(this.record.instructorId, this.vari[0].INSTRUCTOR_ID, INFO_DRILLDOWN_TYPE.SUPERVISOR);
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: INFO_DRILLDOWN_TYPE): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue":  "",
                "drilldownValue2": fieldData,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            })
        }
    }

    getSkillLevel(): void {
        if (this.record.skillLevel) {
            let params: FindFormSkillLevelRequestDTO = {
                'businessUnit': this.userData.businessUnit,
                'moduleType':   'TM',
                'skillLevel':   this.record.skillLevel
            };
            this.angularDataService.findSkillLevelList(params).subscribe(data => {
                if (!data.message && data.skillLevelList.length > 0) {
                    this.record.skillDesc = data.skillLevelList[0].skillDesc;
                } else {
                    this.record.skillDesc = null;
                }
            });
        } else {
            this.record.skillDesc = null;
        }
    }
}
