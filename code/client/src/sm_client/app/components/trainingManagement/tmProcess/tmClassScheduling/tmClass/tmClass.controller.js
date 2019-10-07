// LINT_TAG 8863951400D03EBA98EDE84DFF1C8BB5375116AD68C6806447028D296F493457
'use strict';
import $log from 'hlog';
import TmClassSchedulingController from '../tmClassScheduling.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openSkillLevelFindForm } from '../../../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openCourseTemplateFindForm } from '../../../../common/courseTemplateFindForm/courseTemplateFindForm.controller';
import { openPersonnelIdFindForm } from '../../../../common/personnelIdFindForm/personnelIdFindForm.controller';

class TmClassController extends TmClassSchedulingController {
    constructor ( tmClassService, dataService, $state, tmclassschedulingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super( 'tmClass', dataService, tmclassschedulingdomain, tmClassService, $state, $stateParams, $q, $scope, $timeout, $location );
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

        this.record = {};
        if (this.domain.currentSelectedRecord) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.convertDate(this.record);
            this.loadAttachmentsAndMemoText();
        }

        this.getTrainingMethodList();
        this.getRoomSetupList();
        this.getFollowupFrequencyList();
        this.durationTypeList = [ "H", "D", "W", "M", "Y" ];

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.convertDate(self.record);
            self.loadAttachmentsAndMemoText();
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.record);
        } );

        $scope.$on( 'ERROR_ON_SAVE', function ( event, arg ) {
            self.warningMessage = self.vari[0][arg];
        } );

        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.currentSelectedRecord = angular.copy(self.domain.originalRecord);
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.convertDate(self.record);
            self.loadAttachmentsAndMemoText();
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {

        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.$state.go( "app.trainingmanagement.tmclassscheduling.classschedulinglist" );
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited && !self.domain.newRecord) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessTmClass').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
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
    }

    getTrainingMethodList() {
        this.dataService
            .getTmTrainingMethodList({ "businessUnit": this.userData.businessUnit })
            .then(result => result.data)
            .then(data => {
                this.domain.trainingMethodList = data.trainingMethodList.map(item => item.trainingMethod) || [];
            });
    }

    getRoomSetupList() {
        this.dataService
            .getTmRoomSetupList({ "businessUnit": this.userData.businessUnit })
            .then(result => result.data)
            .then(data => {
                this.domain.roomSetupList = data.roomSetupList.map(item => item.roomSetup) || [];
            });
    }

    getFollowupFrequencyList() {
        this.dataService
            .getTmSurveyFollowUpFreqList({ "businessUnit": this.userData.businessUnit })
            .then(result => result.data)
            .then(data => {
                this.domain.followUpFrequencyList = data.surveyFollowUpList.map(item => item.surveyFreq) || [];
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
        this.classPurposeAttachSettings.isViewOnly = this.isScreenReadOnly();
        this.instructorCommentsAttachSettings.attachmentGrp = this.record ? this.record.attachmentGrp2 : 0;
        this.instructorCommentsAttachSettings.isViewOnly = this.isScreenReadOnly();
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
            this.record.skillLevel = selectedRowData.skillLevel;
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
        editorConfig.readOnly = 'vm.isScreenReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.record.classPurpose',
            "readOnly": 'vm.isScreenReadOnly()',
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
        editorConfig.readOnly = 'vm.isScreenReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.record.instructorComments',
            "readOnly": 'vm.isScreenReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default TmClassController;
