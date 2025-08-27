'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, QueryList, ViewChildren } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TmClassSchedulingCommonController } from '../tmClassSchedulingCommon.controller';
import { TmClassSchedulingDomain, TmTrainingClassRecord } from '../tmClassScheduling.domain';
import { TmClassSchedulingService } from '../tmClassScheduling.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmClassService } from './tmClass.service';
import { DOMAIN_EVENT_TYPES, Enums, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { CourseTemplateFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/courseTemplateFindForm/courseTemplateFindForm.component';
import { PersonnelIdFindFormComponent, PersonnelIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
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
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { TmClassScheduleDTO } from 'src/sm_client/app/common/dataservice/dto/tmClassScheduleDTO.model';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { SkillLevelFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module';
import { PersonnelIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module';
import { MakeValidFloatingPointData } from 'src/sm_client/app/common/tipAttributeDirectives/makeValidFloatingPointData/makeValidFloatingPointData.directive';

@Component({
    selector: 'tm-class',
    templateUrl: './tmClass.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        TipDateFieldModule,
        DxHtmlEditorModule,
        FormsModule,
        SkillLevelFindFormModule,
        PersonnelIdFindFormModule,
        MakeValidFloatingPointData
    ],    
})
export class TmClassComponent extends TmClassSchedulingCommonController implements OnInit, OnDestroy, AfterViewInit {
    record: TmTrainingClassRecord;
    courseTemplateData: TmCourseTemplates;
    skillLevelData: GInspSkillLevel;
    durationTypeList: string[];
    reasonModified: string;
    disableCourseId: boolean;
    useTemplate: boolean;
    classPurposeAttachSettings: TipAttachmentSettings;
    instructorCommentsAttachSettings: TipAttachmentSettings;
    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    courseTemplateFindForm = new LazyLoadedChildHelper<CourseTemplateFindFormComponent>();
    personnelIdFindForm = new LazyLoadedChildHelper<PersonnelIdFindFormComponent>();
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    messageDialogBoxService: MessageDialogBoxService;
    
    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(e: SkillLevelFindFormComponent) {
        this.skillLevelFindForm.componentSetter(e);
    }
    @ViewChild(CourseTemplateFindFormComponent) set courseTemplateFindFormInit(e: CourseTemplateFindFormComponent) {
        this.courseTemplateFindForm.componentSetter(e);
    }
    @ViewChild(PersonnelIdFindFormComponent) set personnelIdFindFormInit(e: PersonnelIdFindFormComponent) {
        this.personnelIdFindForm.componentSetter(e);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild("classPurposeContainer") classPurposeContainer: DxHtmlEditorComponent;
    @ViewChild("classPurposeAttachment") classPurposeAttachment: TipAttachmentBarComponent;
    @ViewChild("instructorCommentsContainer") instructorCommentsContainer: DxHtmlEditorComponent;
    @ViewChild("instructorCommentsAttachment") instructorCommentsAttachment: TipAttachmentBarComponent;
    
    constructor(public tmClassService: TmClassService, tmClassSchedulingService: TmClassSchedulingService, tmClassSchedulingDomain: TmClassSchedulingDomain, tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService) {
        super('tmClass', tmClassSchedulingDomain, tmClassSchedulingService, tipSharedService);
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.record = {};
        this.durationTypeList = [ "H", "D", "W", "M", "Y" ];
        this.getTrainingMethodList();
        this.getRoomSetupList();
        this.getFollowupFrequencyList();
        this.getSkillLevelList();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadData();
            this.loadAttachmentsAndMemoText();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            if(this.validateDates(this.record.plannedStartDate, this.record.plannedEndDate, '#plannedStartDateId')) {
                this.saveData(this.record);
            }
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalRecord);
            this.loadData();
            this.loadAttachmentsAndMemoText();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.loadData();
        setTimeout(() => {
            this.setEditorConfigForClassPurpose();
            this.setEditorConfigForRemarks();
        }, 100);
        this.initializeAttachmentSetting();
        this.loadAttachmentsAndMemoText();
    }

    loadData(): void {
        this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.prevClassPurposeAttachGrp = this.record.attachmentGrp;
        this.prevInstructorAttachGrp = this.record.attachmentGrp2;
        this.disableCourseId = (this.record.courseId && this.record.courseId != null) ? true : false;
        this.convertDate(this.record);
    }

    isTmClassReadOnly(): boolean {
        let readOnly: boolean = false;
        if (this.isScreenReadOnly()) {
            readOnly = true;
        } else if (this.domain.tmPwadmin.personnelAccess == 0 && !this.domain.newRecord) {
            if (isNullOrEmpty(this.userData.personnelId) || isNullOrEmpty(this.record.instructorId)) {
                readOnly = true;
            } else if (this.userData.personnelId.toUpperCase() != this.record.instructorId.toUpperCase()) {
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

        this.domain.allAttachmentBars = [ this.classPurposeAttachment ];
        this.domain.classPurposeAttachment = this.classPurposeAttachment;
        if(this.instructorCommentsAttachment){
            this.domain.allAttachmentBars.push(this.instructorCommentsAttachment);
            this.domain.instructorCommentsAttachment = this.instructorCommentsAttachment;
        }
    }

    getSkillLevelList(): void {
        if (!this.domain.skillLevelList || !this.domain.skillLevelList.length) {
            this.domain.skillLevelList = [];

            let params: FindFormInspectionSkillLevelRequestDTO = {};
            params.businessUnit = this.userData.businessUnit;

            this.angularDataService.getInspectionSkillLevelList(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info("getSkillLevelList result: ", data);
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
        if (this.record.tcMtsn > 0 ) {
            this.loadClassPurpose(this.record);
        }
        if (this.record.tiMtsn > 0 ) {
            this.loadInstCommnets(this.record);
        }
    }

    setEditorConfigForClassPurpose(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            let instance: dxHtmlEditor = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.classPurposeChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.classPurposeContainer, editorConfig);
    }

    setEditorConfigForRemarks(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            let instance: dxHtmlEditor = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.instructorCommentsChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        if(this.instructorCommentsContainer){
            setHtmlConfigToComponent(this.instructorCommentsContainer, editorConfig);
       }
    }

    loadClassPurpose(record: TmTrainingClassRecord): void {
        if (record.tcMtsn && record.tcMtsn > 0) {
            let params: MemoRequestDTO = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = record.tcMtsn;
            params.businessUnit = record.businessUnit;
            this.tmClassSchedulingService.getMemoText(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord.classPurpose = data.memoHtml;
                    this.record.classPurpose = data.memoHtml;
                }
            });
        } else {
            this.domain.currentSelectedRecord.classPurpose = "";
            this.record.classPurpose = "";
        }
        this.domain.originalRecord.classPurpose = this.record.classPurpose;
    }

    loadInstCommnets(record: TmTrainingClassRecord): void {
        if (record.tiMtsn && record.tiMtsn > 0) {
            let params: MemoRequestDTO = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = record.tiMtsn;
            params.businessUnit = record.businessUnit;
            this.tmClassSchedulingService.getMemoText(params).subscribe(data => {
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

    classPurposeAttachmentSaveEvent(attachmentGrp: number): void {
        // TODO: Fix hlog usage - $log.info("classPurposeAttachments: ", attachmentGrp);
        this.record.attachmentGrp = attachmentGrp;
        this.classPurposeAttachSettings.attachmentGrp = attachmentGrp;
        this.valChanged();
    }

    classPurposeChanged(): void {
        this.record.isClassPurposeRevised = 'T';
        this.valChanged();
    }

    instructorCommentsAttachmentSaveEvent(attachmentGrp: number): void {
        // TODO: Fix hlog usage - $log.info("instructorCommentsAttachments: ", attachmentGrp);
        this.record.attachmentGrp2 = attachmentGrp;
        this.instructorCommentsAttachSettings.attachmentGrp = attachmentGrp;
        this.valChanged();
    }

    instructorCommentsChanged(): void {
        this.record.isInstCommentsRevised = 'T';
        this.valChanged();
    }

    valChanged(): void {
        if (!isNullOrEmpty(this.record.dateCompleted)
            && this.record.updatePersonnelToSkillRel == 'T'
            && this.domain.saveDataDisable) {
            this.uncheckAndShowWarningForUpdatePersonnelToSkillRel();
        }
        this.domain.recordIsEdited();
    }

    uncheckAndShowWarningForUpdatePersonnelToSkillRel(): void {
        this.record.updatePersonnelToSkillRel = 'F';
        this.showMessageBox('MAKING_CHANGES_TO_A_CLASS_WHICH_HAS_UPDATE_PERSONNEL_TO_SKILL_RELATION_RECORDS_APPLIED', MESSAGE_DIALOG_BOX.OK);
    }

    drilldownInstructorId(): void {
        this.showInfoDrilldownFrom(this.record.instructorId, this.getVariMessage('INSTRUCTOR_ID'), INFO_DRILLDOWN_TYPE.SUPERVISOR);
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

    async onCourseIdChange(): Promise<void> {
        this.useTemplate = true;
        if (await this.validCourseId()) {
            await this.askToUseTemplate();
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
        //Skip the step if course id is not changed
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

    async getMemoText(mtsn: number, businessUnit: string): Promise<any> {
        let params: MemoRequestDTO = {};
        params.moduleType = "TM";
        params.rStatus = "A";
        params.mtsn = mtsn;
        params.businessUnit = businessUnit;
        return await firstValueFrom(this.tmClassSchedulingService.getMemoText(params)).then(data => data.memoHtml);
    }

    clearData(): void {
        this.showMessageBox('CLEARING_THE_FORM_WILL_ABANDON_YOUR_CHANGES_ARE_YOU_SURE_YOU_WANT_TO_CLEAR_THE_FORM', MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.prevClassPurposeAttachGrp = this.record.attachmentGrp;
                this.prevInstructorAttachGrp = this.record.attachmentGrp2;

                this.record = this.domain.getNewRecord(this.userData);
                this.record.tmTrainingClassPk = this.domain.currentSelectedRecord.tmTrainingClassPk;
                this.record.trainingClassSn = this.domain.currentSelectedRecord.trainingClassSn;
                this.record.revision = this.domain.currentSelectedRecord.revision;
                this.record.dateModified = this.domain.currentSelectedRecord.dateModified;
                this.record.whoModified = this.domain.currentSelectedRecord.whoModified;
                this.disableCourseId = false;
                this.domain.recordIsEdited();
            }
        });
    }

    applyClicked(): void {
        let message: string = "APPLY_UPDATE_PERSONNEL_TO_SKILL_RELATION_RECORDS_WARN_MESSAGE_NO_TEST";
        if (this.skillLevelData && this.skillLevelData.testingReq == 'T') {
            message = "APPLY_UPDATE_PERSONNEL_TO_SKILL_RELATION_RECORDS_WARN_MESSAGE";
        }
        this.showMessageBox(message, MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                if (this.skillLevelData && this.skillLevelData.testingReq != 'T') {
                    // see if class members who were Present also have
                    let prob: boolean = false;
                    for (let item of this.record.tmSchedulingDTO) {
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
        let params: UpdatePersonnelToSkillRecordsRequestDTO = {
            "tmClassScheduleDTO": this.domain.currentSelectedRecord as TmClassScheduleDTO,
            "businessUnit":       this.domain.currentSelectedRecord.businessUnit,
            "reasonModified":     this.reasonModified
        };
        this.convertDateBackToDbCompatible(params.tmClassScheduleDTO);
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
                this.prevClassPurposeAttachGrp = this.record.attachmentGrp;
                this.prevInstructorAttachGrp = this.record.attachmentGrp2;
                this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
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

    canEditInstructor(): boolean {
        let canEdit: boolean = false;

        if (this.domain.tmPwadmin && (this.domain.tmPwadmin.editInstructorInfo == 'T' || 
                                     (this.domain.tmPwadmin.editInstructorInfo == 'F' && 
                                     (this.domain.newRecord == true || ( this.domain.userPersonnelInfo && this.domain.userPersonnelInfo[0].personnelId == this.domain.originalRecord.instructorId))))) {
            canEdit = true;
        } 
 
        return canEdit;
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

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.showMessageBox('SAVE_DATA_WARNING', MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    checkValidInstructorId() {
        let params = {
            "personnelId":    this.record.instructorId,
            "businessUnit":   this.userData.businessUnit,
        };
        this.angularDataService.findPersonnelIdList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(this.lang[data.message]);
            } else if(!data.personnelIdList || data.personnelIdList.length == 0) {
                this.showWarningMessage('PLEASE_ENTER_A_VALID_INSTRUCTOR_ID', 'tmClass7');
            }
        });
    }

    showWarningMessage(warningMessage: string, elementId?: string) {
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => { 
            if(!isNullOrEmptyZeroAsNotNull(elementId)) {
                setTimeout(() => {
                    this.doFocus(elementId);
                 }, 100);
            }
        });
    }

    validateDates(dateFrom, dateTo, focusId) {
        if (this.validateDateRange(dateFrom, dateTo) < 0) {
            this.messageDialogBoxService.show(this.vari[0].PLANNED_END_DATE_MUST_BE_GREATER_THAN_OR_EQUAL_TO_PLANNED_START_DATE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $(focusId).trigger('focus');
            });
            return false;
        }
        return true;
    }
}
