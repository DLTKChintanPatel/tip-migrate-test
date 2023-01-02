// LINT_TAG F6FA0562C306CE430DDE888EC2F12542BC87D566C464A837E291BEA604C9231C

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
        this.getTmParameters();
        this.getSkillLevelDesc();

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
            self.getSkillLevelDesc();
        });

        $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            if (this.domain.recordEdited && fromState.name != toState.name) {
                event.preventDefault();
                let warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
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
        this.domain.allAttachmentBarSettings = [ this.coursePurposeAttachmentSettings ];
    }

    loadInstructionMemoText () {
        if (this.domain.currentSelectedRecord) {
            this.coursePurposeAttachmentSettings.attachmentGrp = this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord.attachmentGrp : 0;
            this.coursePurposeAttachmentSettings.isViewOnly = this.domain.isScreenReadOnly  || this.domain.currentSelectedRecord.rstatus == 'I' || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
            this.coursePurposeAttachmentSettings.businessUnit = this.domain.currentSelectedRecord.businessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit;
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
                        this.domain.memoText = this.memoText;
                    } );
            } else {
                this.memoText = '';
                this.domain.memoText = "";
                this.memoTextEdited = false;
            }
        }
    }

    getTmParameters() {
        this.dataService
            .getTmParameters({ "businessUnit": this.userData.businessUnit })
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.tmSetup = data.setup;
                }
            });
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

    getSkillLevelDesc() {
        let params = {
            "skillLevel":       this.domain.currentSelectedRecord.skillLevel,
            "skillDesc":        null,
            "trainingTypeCode": null,
            "trainingType":     null,
            "skillClass":       null,
            "moduleType":       null,
            "businessUnit":     this.userData.businessUnit
        };
        this.dataService.findSkillLevelList(params).then(data =>{
            if (!data.data.message && data.data.skillLevelList && data.data.skillLevelList.length == 1) {
                this.domain.currentSelectedRecord.skillLevelDesc = data.data.skillLevelList[0].skillDesc;
            } else {
                this.domain.currentSelectedRecord.skillLevelDesc = "";
            }
        });
    }

    openSkillLevelFind() {
        angular.element("#skillLevelQuery").modal("show");
        openSkillLevelFindForm(this);
    }

    skillLevelFindFormGridClickOK(selectedRowData) {
        if (selectedRowData) {
            this.domain.currentSelectedRecord.skillLevel = selectedRowData.skillLevel;
            this.domain.currentSelectedRecord.skillLevelDesc = selectedRowData.skillDesc;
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
        this.dataChanged();
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.memoTextUpdated();
                }
            });
        };
        editorConfig.readOnly = 'vm.isMemoReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.memoText',
            "readOnly": 'vm.isMemoReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isMemoReadOnly() {
        return this.domain.isScreenReadOnly  || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.rstatus == 'I' || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }
}

export default TmCourseTemplateCourseController;
