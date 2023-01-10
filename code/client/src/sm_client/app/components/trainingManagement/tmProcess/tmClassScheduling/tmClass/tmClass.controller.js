// LINT_TAG FF0F2AD8FFF7B40733FC61678277CB2B57AB81EACB75D8692917A080D3B27586
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import TmClassSchedulingController from '../tmClassScheduling.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openSkillLevelFindForm } from '../../../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openCourseTemplateFindForm } from '../../../../common/courseTemplateFindForm/courseTemplateFindForm.controller';
import { openPersonnelIdFindForm } from '../../../../common/personnelIdFindForm/personnelIdFindForm.controller';
import { showInfoDrilldown } from '../../../../common/infoDrilldownForm/infoDrilldownForm.controller';

class TmClassController extends TmClassSchedulingController {
    constructor ( tmClassService, dataService, $state, tmclassschedulingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super( 'tmClass', dataService, tmclassschedulingdomain, tmClassService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmClassService = tmClassService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmclassschedulingdomain;
        this.warningMessOkClickAction = null;
        this.messageDialogBoxService = messageDialogBoxService;
        this.findFormLoaded = {};
        this.initializeAttachmentSetting();
        this.disableCourseId = false;

        this.record = {};
        if (this.domain.currentSelectedRecord) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.disableCourseId = (this.record.courseId && this.record.courseId != null) ? true : false;
            this.convertDate(this.record);
            this.loadAttachmentsAndMemoText();
        }

        this.scheduleList = this.record.tmSchedulingDTO;

        this.getTrainingMethodList();
        this.getRoomSetupList();
        this.getFollowupFrequencyList();
        this.durationTypeList = [ "H", "D", "W", "M", "Y" ];
        this.getSkillLevelList(this);

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.disableCourseId = (self.record.courseId && self.record.courseId != null) ? true : false;
            self.convertDate(self.record);
            self.loadAttachmentsAndMemoText();
        } );
        $scope.$on( 'SAVE_DATA', async function ( ) {
            self.saveData(self.record);
        } );

        $scope.$on( 'ERROR_ON_SAVE', function ( event, arg ) {
            self.warningMessage = self.vari[0][arg];
        } );

        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.currentSelectedRecord = angular.copy(self.domain.originalRecord);
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.disableCourseId = (self.record.courseId && self.record.courseId != null) ? true : false;
            self.convertDate(self.record);
            self.loadAttachmentsAndMemoText();
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {

        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.$state.go( "app.trainingmanagement.tmclassscheduling.classschedulinglist" );
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessTmClass').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    isTmClassReadOnly() {
        let readOnly = false;
        if (this.isScreenReadOnly()) {
            readOnly = true;
        } else if (this.domain.tmPwadmin.personnelAccess == 0 && !this.domain.newRecord) {
            if (this.isNullOrEmpty(this.userData.personnelId) || this.isNullOrEmpty(this.domain.currentSelectedRecord.instructorId)) {
                readOnly = true;
            } else if (this.userData.personnelId.toUpperCase() != this.domain.currentSelectedRecord.instructorId.toUpperCase()) {
                readOnly = true;
            }
        } else if (this.domain.tmPwadmin.personnelAccess == 1 && !this.domain.newRecord) {
            let deptNumMatch = false;
            this.domain.deptNumList.forEach(deptNum => {
                deptNumMatch = (deptNum == this.userData.deptResp ? true : deptNumMatch);
            });
            readOnly = !deptNumMatch;
        }
        return readOnly;
    }

    initializeAttachmentSetting() {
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

        this.setupAttachBars( this.classPurposeAttachSettings );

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

        this.setupAttachBars( this.instructorCommentsAttachSettings );

        this.domain.allAttachmentBarSettings = [
            this.classPurposeAttachSettings,
            this.instructorCommentsAttachSettings
        ];
    }

    getSkillLevelList(self) {
        if (!self.domain.skillLevelList || !self.domain.skillLevelList.length) {
            self.domain.skillLevelList = [];

            let params = {};
            params.businessUnit = self.userData.businessUnit;

            self.dataService.getInspectionSkillLevelList(params).then( (result) => {
                $log.info("getSkillLevelList result: ", result);
                let data = result.data;
                if ( data.message ) {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.skillLevelList = data.gInspSkillLevel;
                }
            });
        }
    }

    getTrainingMethodList() {
        this.dataService
            .getTmTrainingMethodList({ "businessUnit": this.userData.businessUnit })
            .then(result => result.data)
            .then(data => {
                this.domain.trainingMethodList = data.trainingMethodList.map(item => item.trainingMethod) || [];
                this.domain.trainingMethodList.sort();
            });
    }

    getRoomSetupList() {
        this.dataService
            .getTmRoomSetupList({ "businessUnit": this.userData.businessUnit })
            .then(result => result.data)
            .then(data => {
                this.domain.roomSetupList = data.roomSetupList.map(item => item.roomSetup) || [];
                this.domain.roomSetupList.sort();
            });
    }

    getFollowupFrequencyList() {
        this.dataService
            .getTmSurveyFollowUpFreqList({ "businessUnit": this.userData.businessUnit })
            .then(result => result.data)
            .then(data => {
                this.domain.followUpFrequencyList = data.surveyFollowUpList.map(item => item.surveyFreq) || [];
                this.domain.followUpFrequencyList.sort();
            });
    }

    convertDate(record) {
        if (record) {
            this.record.plannedStartDate = this.frmtDateToDate( record.plannedStartDate );
            this.record.plannedEndDate = this.frmtDateToDate( record.plannedEndDate );
            this.record.dateCompleted = this.frmtDateToDate( record.dateCompleted );
            this.record.dateModified = this.frmtDateToDate( record.dateModified );
        }
    }

    loadAttachmentsAndMemoText() {
        this.classPurposeAttachSettings.attachmentGrp = this.record ? this.record.attachmentGrp : 0;
        this.classPurposeAttachSettings.isViewOnly = this.isTmClassReadOnly();
        this.instructorCommentsAttachSettings.attachmentGrp = this.record ? this.record.attachmentGrp2 : 0;
        this.instructorCommentsAttachSettings.isViewOnly = this.isTmClassReadOnly();
        // $("#classPurpose").attr("contenteditable", !this.isScreenReadOnly());
        // $("#instructorComments").attr("contenteditable", !this.isScreenReadOnly());
        // $("#classPurpose").html(this.record.classPurpose);
        // $("#instructorComments").html(this.record.instructorComments);
        if (this.record.tcMtsn > 0 && !this.record.classPurpose) {
            this.loadClassPurpose(this.record);
        }
        if (this.record.tiMtsn > 0 && !this.record.instructorComments) {
            this.loadInstCommnets(this.record);
        }
    }

    canEditInstructor() {
        let canEdit = false;

        if (this.domain.tmPwadmin && this.domain.tmPwadmin.editInstructorInfo == 'T') {
            canEdit = true;
        }

        return canEdit;
    }

    canViewInstructorDetails() {
        let canView = false;

        if (this.domain.tmPwadmin && (this.domain.tmPwadmin.editInstructorInfo == 'T' || this.userData.personnelId == this.record.instructorId)) {
            canView = true;
        }

        return canView;
    }

    loadClassPurpose (ref) {
        if ( ref.tcMtsn && ref.tcMtsn > 0  ) {
            let params = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = ref.tcMtsn;
            params.businessUnit = ref.businessUnit;

            let self = this;
            self.tmClassService.getMemoText( params ).then( data => {
                if ( data.message ) {
                    if ( self.vari[0][data.message] ) {
                        self.warningMessage = self.vari[0][data.message];
                    } else {
                        self.warningMessage = data.message;
                    }
                    angular.element( '#warningMessTmClass' ).modal( 'show' );
                } else {
                    self.domain.currentSelectedRecord.classPurpose = data.memoHtml;
                    self.record.classPurpose = data.memoHtml;
                    $("#classPurpose").html(data.memoHtml);
                }
            } );
        } else {
            $("#classPurpose").html("");
            self.domain.currentSelectedRecord.classPurpose = "";
            self.record.classPurpose = "";
        }
        this.domain.originalRecord.classPurpose = this.record.classPurpose;
    }

    loadInstCommnets (ref) {
        if ( ref.tiMtsn && ref.tiMtsn > 0  ) {
            let params = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = ref.tiMtsn;
            params.businessUnit = ref.businessUnit;

            let self = this;
            self.tmClassService.getMemoText( params ).then( data => {
                if ( data.message ) {
                    if ( self.vari[0][data.message] ) {
                        self.warningMessage = self.vari[0][data.message];
                    } else {
                        self.warningMessage = data.message;
                    }
                    angular.element( '#warningMessTmClass' ).modal( 'show' );
                } else {
                    self.domain.currentSelectedRecord.instructorComments = data.memoHtml;
                    self.record.instructorComments = data.memoHtml;
                    $("#instructorComments").html(data.memoHtml);
                }
            } );
        } else {
            $("#instructorComments").html("");
            self.domain.currentSelectedRecord.instructorComments = "";
            self.record.instructorComments = "";
        }
        this.domain.originalRecord.instructorComments = this.record.instructorComments;
    }

    openLoginIdForm(contact) {
        this.findFormLoaded.tiploginidfindform = true;
        this.timeout(() => {
            this.contactLoginFind = contact;
            angular.element("#loginIdQuery").modal("show");
            openLoginIdFindForm(this);
        }, 0);
    }

    loginIdFindFormGridClickOK(selectedRow) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRow && selectedRow[0].loginId) {
            if (this.contactLoginFind == "primary") {
                this.record.primaryLocationContact = selectedRow[0].loginId;
            }
            if (this.contactLoginFind == "secondary") {
                this.record.secondaryLocationContact = selectedRow[0].loginId;
            }
            if (this.contactLoginFind == "alternate") {
                this.record.alternateLocationContact = selectedRow[0].loginId;
            }
        }
    }

    async onCourseIdChange() {
        self = this;
        self.useTemplate = true;
        if (await self.validCourseId()) {
            await self.askToUseTemplate(self);
        }
    }

    classPurposeAttachments ( attachmentGrp ) {
        $log.info( "classPurposeAttachments: ", attachmentGrp );
        this.record.attachmentGrp = attachmentGrp;
        this.valChanged();
    }

    classPurposeChanged() {
        this.record.isClassPurposeRevised = 'T';
        // this.record.classPurpose = this.classPurpose;
        this.valChanged();
    }

    instructorCommentsAttachments ( attachmentGrp ) {
        $log.info( "instructorCommentsAttachments: ", attachmentGrp );
        this.record.attachmentGrp2 = attachmentGrp;
        this.valChanged();
    }

    instructorCommentsChanged() {
        this.record.isInstCommentsRevised = 'T';
        // this.record.instructorComments = this.instructorComments;
        this.valChanged();
    }

    valChanged () {
        if (!this.isNullOrEmpty(this.record.dateCompleted)
            && this.record.updatePersonnelToSkillRel == 'T'
            && this.domain.saveDataDisable) {
            this.uncheckAndShowWarningForUpdatePersonnelToSkillRel();
        }
        this.domain.recordIsEdited();
    }

    openSkillLevelFindFormModal() {
        this.findFormLoaded.tipskilllevelfindform = true;
        this.timeout(() => {
            angular.element("#skillLevelQuery").modal("show");
            openSkillLevelFindForm(this, "TM", false);
        }, 0);
    }

    skillLevelFindFormGridClickOK(selectedRowData) {
        if (selectedRowData) {
            this.skillLevelData = selectedRowData;
            this.record.skillLevel = selectedRowData.skillLevel;
            this.record.skillDesc = selectedRowData.skillDesc;
            this.valChanged();
        }
    }

    openCourseTemplateFindFormModal() {
        this.findFormLoaded.tipcoursetemplatefindform = true;
        this.timeout(() => {
            angular.element("#courseTemplateQuery").modal("show");
            openCourseTemplateFindForm(this, false);
        }, 0);
    }

    courseTemplateFindFormGridClickOK(selectedRow) {
        if (selectedRow) {
            this.record.courseId = selectedRow.courseId;
            this.valChanged();
            this.onCourseIdChange();
        }
    }

    async validCourseId() {
        if (!this.record.tmTrainingClassPk || (this.record.tmTrainingClassPk && this.record.courseId != this.domain.currentSelectedRecord.courseId)) {
            let params = {
                "courseId":     this.record.courseId,
                "businessUnit": this.userData.businessUnit
            };
            let courseTemplate = await this.dataService.getTmCourseTemplateList(params);
            if (courseTemplate.data && courseTemplate.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessTmClass').modal('show');
                return false;
            } else {
                let courseTemplateListGridData = courseTemplate.data.tmCourseTemplateList;
                if (courseTemplateListGridData && courseTemplateListGridData.length == 1) {
                    this.courseTemplateData = courseTemplateListGridData[0];
                    return true;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_COURSE_ID;
                    angular.element('#warningMessTmClass').modal('show');
                    setTimeout(() => {
                        this.scope.$apply();
                    });
                    return false;
                }
            }
        } else {
            this.useTemplate = false;
            return true;
        }
    }

    async askToUseTemplate(self) {
        //Skip the step if course id is not changed
        if (self.useTemplate) {
            let msg = self.vari[0].DO_YOU_LIKE_TO_USE_COURSE_TEMPLATE;
            self.showWarningMessage(msg, self.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL).then(async res => {
                if (res == self.enums.MESSAGE_DIALOG_BOX.YES) {
                    self.record.trainingClassDesc = self.domain.currentSelectedRecord.trainingClassDesc;
                    self.record.courseId = self.courseTemplateData.courseId;
                    self.record.courseDesc = self.courseTemplateData.courseDesc;
                    self.record.skillLevel = self.courseTemplateData.skillLevel;
                    self.record.courseDurationType = self.courseTemplateData.courseDurationType;
                    self.record.courseDuration = self.courseTemplateData.courseDuration;
                    self.record.trainingMethod = self.courseTemplateData.trainingMethod;
                    self.record.roomSetup = self.courseTemplateData.roomSetup;
                    self.record.trainingLocation = self.courseTemplateData.trainingLocation;
                    self.record.instructorId = self.courseTemplateData.instructorId;
                    self.record.startTime = self.courseTemplateData.startTime;
                    self.record.endTime = self.courseTemplateData.endTime;
                    self.record.minAttendees = self.courseTemplateData.minAttendees;
                    self.record.maxAttendees = self.courseTemplateData.maxAttendees;
                    self.record.surveyReq = self.courseTemplateData.surveyReq;
                    self.record.followupSurveyReq = self.courseTemplateData.followupSurveyReq;
                    self.record.surveyFreq = self.courseTemplateData.surveyFreq;
                    self.record.courseBudget = self.courseTemplateData.courseBudget;
                    self.record.budgetApproved = self.courseTemplateData.budgetApproved;
                    self.record.actualCost = self.courseTemplateData.actualCost;
                    self.record.testingReq = self.courseTemplateData.testingReq;
                    self.record.gradeReq = self.courseTemplateData.gradeReq;
                    self.record.certificateReq = self.courseTemplateData.certificateReq;
                    self.record.refresherCourseOnly = self.courseTemplateData.refresherCourseOnly;
                    self.record.gradeParams = self.courseTemplateData.gradeParams;
                    if ( self.courseTemplateData.attachmentGrp ) {
                        let attachmentGroup = await self.copyAttachmentGroup(self.courseTemplateData.attachmentGrp);
                        if (attachmentGroup) {
                            self.record.attachmentGrp = attachmentGroup;
                            self.classPurposeAttachSettings.attachmentGrp = attachmentGroup;
                        }
                    }
                    if ( self.courseTemplateData.ctMtsn ) {
                        let classPurpose = await self.getMemoText(self.courseTemplateData.ctMtsn, self.courseTemplateData.businessUnit);
                        if (classPurpose) {
                            self.record.classPurpose = classPurpose;
                            $("#classPurpose").html(classPurpose);
                            self.record.isClassPurposeRevised = 'T';
                        }
                    }
                } else if (res == self.enums.MESSAGE_DIALOG_BOX.NO) {
                    self.record.courseId = self.courseTemplateData.courseId;
                    self.record.trainingClassDesc = self.domain.currentSelectedRecord.trainingClassDesc;
                }
            });
        }
    }

    async copyAttachmentGroup(attachmentGrp) {
        let copyToAttachmentDTO = {
            "moduleType":    this.classPurposeAttachSettings.moduleType,
            "rStatus":       "A",
            "businessUnit":  this.classPurposeAttachSettings.businessUnit,
            "attachmentGrp": 0
        };
        var copyAttachmentsDTO = {
            "copyFromAttachmentDTO": {},
            "copyToAttachmentDTO":   copyToAttachmentDTO
        };
        copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.classPurposeAttachSettings.moduleType;
        copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
        copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.classPurposeAttachSettings.businessUnit;
        copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = attachmentGrp;

        let result = await this.dataService.copyAttachments( copyAttachmentsDTO );
        if (result) {
            if (result.data) {
                return result.data;
            } else {
                return 0;
            }
        }
    }

    async getMemoText(mtsn, businessUnit) {
        let params = {};
        params.moduleType = "TM";
        params.rStatus = "A";
        params.mtsn = mtsn;
        params.businessUnit = businessUnit;
        let self = this;
        let data = await self.tmClassService.getMemoText( params );
        if (data) {
            return data.memoHtml;
        }
    }

    openPersonnelIdFindFormModal() {
        this.findFormLoaded.tippersonnelidfindform = true;
        this.timeout(() => {
            angular.element("#personnelIdQuery").modal("show");
            openPersonnelIdFindForm(this, false);
        }, 0);
    }

    personnelIdFindFormGridClickOK(selectedRow) {
        if (selectedRow) {
            this.record.instructorId = selectedRow.personnelId;
            this.valChanged();
        }
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    clearData() {
        let msg = this.vari[0].CLEARING_THE_FORM_WILL_ABANDON_YOUR_CHANGES_ARE_YOU_SURE_YOU_WANT_TO_CLEAR_THE_FORM;
        this.showWarningMessage(msg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.record = {};
                this.record.revision = this.domain.originalRecord.revision;
                this.record.dateModified = this.domain.originalRecord.dateModified;
                this.record.whoModified = this.domain.originalRecord.whoModified;
                // this.classPurpose = "";
                // this.instructorComments = "";
                this.disableCourseId = false;
            }
        });
    }

    getEditorConfigForClassPurpose() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.classPurposeChanged();
                }
            });
        };
        editorConfig.readOnly = 'vm.isTmClassReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.record.classPurpose',
            "readOnly": 'vm.isTmClassReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForRemarks() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.instructorCommentsChanged();
                }
            });
        };
        editorConfig.readOnly = 'vm.isTmClassReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.record.instructorComments',
            "readOnly": 'vm.isTmClassReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    applyClicked() {
        let message = "APPLY_UPDATE_PERSONNEL_TO_SKILL_RELATION_RECORDS_WARN_MESSAGE_NO_TEST";
        if ( this.skillLevelData && this.skillLevelData.testingReq == 'T' ) {
            message = "APPLY_UPDATE_PERSONNEL_TO_SKILL_RELATION_RECORDS_WARN_MESSAGE";
        }
        let self = this;
        this.showWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == self.enums.MESSAGE_DIALOG_BOX.YES) {
                if ( self.skillLevelData && self.skillLevelData.testingReq != 'T' ) {
                    // see if class members who were Present also have
                    let prob = false;
                    for (let i = 0; i < self.scheduleList.length; i++) {
                        let item = self.scheduleList[i];
                        if (item.attendance == 'P' && !item.dateClassTaken) {
                            prob = true;
                            break;
                        }
                    }
                    if (prob) {
                        self.showWarningMessage("ATTENDEE_NO_DATE_TAKEN", self.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(res => {
                            if (res == self.enums.MESSAGE_DIALOG_BOX.OK) {
                                self.showReasonForRevision();
                            }
                        });
                    } else {
                        self.showReasonForRevision();
                    }
                } else {
                    self.showReasonForRevision();
                }
            }
        });
    }

    showReasonForRevision() {
        this.reasonModified = this.getVariMessage("SYSTEM_UPDATED_FROM_CLASS_SCHEDULING_SCREEN");
        angular.element('#reasonForRevisionId').modal('show');
    }

    reasonForRevisionOkClick() {
        let params = {
            "tmClassScheduleDTO": this.domain.currentSelectedRecord,
            "businessUnit":       this.domain.currentSelectedRecord.businessUnit,
            "reasonModified":     this.reasonModified
        };

        this.tmClassService.applyUpdatePersonnelToSkillRelationRecords(params).then(data => {
            if (data.message) {
                this.showWarningMessage(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.failedToUpdatePersonnelIdList && data.failedToUpdatePersonnelIdList.length > 0) {
                let message = this.getVariMessage("FOLLOWING_PERSONNEL_IDS_NOT_UPDATED");
                message = message.replace('%1%', this.getFailedPersonnelIds(data.failedToUpdatePersonnelIdList));
                this.showWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            }

            if (!data.message && data.tmClassScheduleDTO) {
                let oldIndex = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                this.domain.currentSelectedRecord = data.tmClassScheduleDTO;
                this.domain.originalGridData[oldIndex] = data.tmClassScheduleDTO;
                this.domain.currentGridResults[this.domain.currentRecordIndex] = data.tmClassScheduleDTO;
                this.record = angular.copy(this.domain.currentSelectedRecord);
            }
        });
    }

    getFailedPersonnelIds(personnelIdList) {
        let failedPersonnelIds  = '' + personnelIdList[0];
        for (let i = 1; i < personnelIdList.length; i++) {
            failedPersonnelIds += (', ' + personnelIdList[i]);
        }
        return failedPersonnelIds;
    }

    isApplyButtonDisable() {
        return (this.isTmClassReadOnly()
            || this.record.updatePersonnelToSkillRel == 'F'
            || !this.domain.saveDataDisable
            || (this.record.testingReq == 'F' && this.skillLevelData && this.skillLevelData.testingReq == 'T')
        );
    }

    isUpdatePersonnelToSkillRelDisable(self) {
        let personnelToSkillRelScreenAccess = lodash.get(self.userData, 'menuAccessMap.TMfrmGEmpToInspSkills571');
        self.skillLevelData = self.domain.skillLevelList.find( item => {
            return item.skillLevel == self.record.skillLevel;
        });
        return self.isTmClassReadOnly()
            || self.isNullOrEmpty(personnelToSkillRelScreenAccess)
            || personnelToSkillRelScreenAccess.accessType != 'E'
            || (self.record.testingReq == 'F' && self.skillLevelData && self.skillLevelData.testingReq == 'T');
    }

    uncheckAndShowWarningForUpdatePersonnelToSkillRel() {
        this.record.updatePersonnelToSkillRel = 'F';
        let warnMessage = this.getVariMessage("MAKING_CHANGES_TO_A_CLASS_WHICH_HAS_UPDATE_PERSONNEL_TO_SKILL_RELATION_RECORDS_APPLIED");
        this.showWarningMessage(warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    drilldownInstructorId() {
        this.showInfoDrilldownFrom(this.record.instructorId, this.vari[0].INSTRUCTOR_ID, this.enums.INFO_DRILLDOWN_TYPE.SUPERVISOR);
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue":  "",
                "drilldownValue2": fieldData,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            this.findFormLoaded.infoDrillDown = true;
            this.timeout(() => {
                showInfoDrilldown(this, caption, params);
            }, 0);
        }
    }

    getSkillLevel() {
        if (this.record.skillLevel) {
            let params = {
                'businessUnit': this.userData.businessUnit,
                'moduleType':   'TM',
                'skillLevel':   this.record.skillLevel
            };
            this.dataService.findSkillLevelList(params)
                .then(data => {
                    if (!data.data.message && data.data.skillLevelList.length > 0) {
                        this.record.skillDesc = data.data.skillLevelList[0].skillDesc;
                    } else {
                        this.record.skillDesc = null;
                    }
                });
        } else {
            this.record.skillDesc = null;
        }
    }
}

export default TmClassController;
