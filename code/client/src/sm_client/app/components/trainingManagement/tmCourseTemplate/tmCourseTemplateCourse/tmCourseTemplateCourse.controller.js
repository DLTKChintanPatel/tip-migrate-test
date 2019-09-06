// LINT_TAG ED551289D87A371A033A1D6BE3D0996D39991E32E1AEBD51C9DD0C37D421041C

'use strict';
import $log from 'hlog';
import TmCourseTemplateController from '../tmCourseTemplate.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openPersonnelIdFindForm } from '../../../common/personnelIdFindForm/personnelIdFindForm.controller';

class TmCourseTemplateCourseController extends TmCourseTemplateController {
    constructor ( dataService, tmCourseTemplateDomain, tmCourseTemplateService, tmCourseTemplateCourseService, $state, $stateParams, $q, $scope, messageDialogBoxService) {
        super( 'tmCourseTemplateCourse', dataService, tmCourseTemplateDomain, tmCourseTemplateService, $state, $stateParams, $q, $scope, messageDialogBoxService);
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = tmCourseTemplateDomain;
        this.Scope = $scope;
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmCourseTemplateCourseService = tmCourseTemplateCourseService;
        this.vari = this.dataService.returnLanguage();

        this.initAttachmentBars ();
        this.loadInstructionMemoText();
        this.getTrainingMethodList();
        this.getRoomSetupList();
        this.getFollowupFrequencyList();

        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "tmCourseTemplateCourse tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        });

        $scope.$on('RECORD_CHANGED', function (event, arg) {
            self.loadInstructionMemoText();
        });
    }

    initAttachmentBars () {
        this.coursePurposeAttachmentSettings = {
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

        this.setupAttachBars( this.coursePurposeAttachmentSettings );
    }

    loadInstructionMemoText () {
        if (this.domain.currentSelectedRecord) {
            this.coursePurposeAttachmentSettings.attachmentGrp = this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord.attachmentGrp : 0;
            this.coursePurposeAttachmentSettings.isViewOnly = this.domain.isScreenReadOnly  || this.domain.currentSelectedRecord.rstatus == 'I';
            $('#coursePurposeMemo').attr('contenteditable', !this.domain.isScreenReadOnly  && this.domain.currentSelectedRecord.rstatus != 'I' );
            // crit instruction
            let memoTextReqDto = {
                "moduleType":   "TM",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.ctMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
                this.dataService
                    .getMemoText( memoTextReqDto )
                    .then(result => result.data)
                    .then( data => {
                        if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                            this.memoText = data.memoHtml;
                        } else {
                            this.memoText = '';
                        }
                        $("#coursePurposeMemo").html(this.memoText);
                    } );
            } else {
                this.memoText = '';
                this.memoTextEdited = false;
                $("#coursePurposeMemo").html('');
            }
        }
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

    openSkillLevelFind() {
        angular.element("#skillLevelQuery").modal("show");
        openSkillLevelFindForm(this);
    }

    skillLevelFindFormGridClickOK(selectedRowData) {
        if (selectedRowData) {
            this.domain.currentSelectedRecord.skillLevel = selectedRowData.skillLevel;
            this.dataChanged();
        }
    }

    openPersonnelIdFindFormModal() {
        angular.element("#personnelIdQuery").modal("show");
        openPersonnelIdFindForm(this, false, true);
    }

    personnelIdFindFormGridClickOK(selectedRowData) {
        if (selectedRowData) {
            this.domain.currentSelectedRecord.instructorId = selectedRowData.personnelId;
            this.dataChanged();
        }
        setTimeout(function() {
            $("#instructorId").focus()
            ;
        }, 200);
    }

    dataChanged() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    memoTextUpdated() {
        this.domain.memoTextEdited = true;
        this.dataChanged();
    }

    coursePurposeAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }
}

export default TmCourseTemplateCourseController;
