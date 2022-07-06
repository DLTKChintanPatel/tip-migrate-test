// LINT_TAG 6573AB0BE3D99562F89C49F467AE65F99785E498011C6E16385D92EF0794D97F
'use strict';
import $log from 'hlog';
import TaskCodeController from '../taskCode.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class TaskCodeFormViewController extends TaskCodeController {
    constructor(taskCodeFormViewService, dataService, $state, taskcodedomain, $stateParams, $q, $scope, $location, $timeout, taskcodeservice) {
        super(taskCodeFormViewService, dataService, $state, taskcodedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.taskCodeFormViewService = taskCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.taskCodeService = taskcodeservice;
        this.domain = taskcodedomain;
        this.memoText = "";
        this.record = {};
        this.memoTextEdited = false;
        this.taskCodeAttachSettings = {
            "isViewOnly":          !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.rstatus == 'I' || this.domain.viewOnly,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  true,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.taskCodeAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.taskCodeAttachSettings ];
        if ($stateParams.createData) {
            this.domain.createRecord();
            this.createRecord();
        }
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.recordChange();
        }
        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
            this.record = {
                "businessUnit":            this.userData.businessUnit,
                "taskPlanMtsn":            0,
                "attachGrpTaskPlan":       0,
                "taskPlanType":            "B",
                "preventPriorTaskEditSeq": "N",
            };
            this.memoTextEdited = false;
            this.memoText = "";
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.recordChange();
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.taskCode && self.record.taskCode != "") {
                self.saveData(self.record, self.memoText, self.memoTextEdited);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_TASK_CODE_VALID);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.recordChange();
        } );

        $scope.$on( 'DELETE_DATA', function ( ) {
            self.recordChange();
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    createRecord() {
        this.record = [];
        this.record = {
            "businessUnit":            this.userData.businessUnit,
            "taskPlanMtsn":            0,
            "attachGrpTaskPlan":       0,
            "taskPlanType":            "B",
            "preventPriorTaskEditSeq": "N",
            "revisedBy":               this.userData.loginId
        };
        this.memoTextEdited = false;
        this.memoText = "";
        this.taskCodeAttachSettings.attachmentGrp = 0;
        this.taskCodeAttachSettings.businessUnit = this.userData.businessUnit;
        this.taskCodeAttachSettings.isViewOnly = false;
        this.domain.currentSelectedRecord = this.record;
    }

    recordChange() {
        this.record = angular.copy(this.domain.currentSelectedRecord);
        this.taskCodeAttachSettings.attachmentGrp = this.record.attachGrpTaskPlan;
        this.taskCodeAttachSettings.businessUnit = this.record.businessUnit;
        this.taskCodeAttachSettings.isViewOnly = this.isMemoViewOnly();
        this.memoTextEdited = false;
        if (this.record.taskPlanMtsn && this.record.taskPlanMtsn > 0) {
            let params = {
                "rStatus":      "A",
                "mtsn":         this.record.taskPlanMtsn,
                "moduleType":   "NC",
                "businessUnit": this.record.businessUnit
            };
            this.dataService.getMemo( params )
                .then( data => {
                    $log.info( 'getMemoText: ', data );
                    if ( data.data.message ) {
                        this.scope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.memoText = data.data.memoHtml;
                    }
                } );
        } else {
            this.memoText = "";
        }
    }

    saveTaskCodeAttachments ( attachmentGrp ) {
        this.record.attachGrpTaskPlan = attachmentGrp;
        this.domain.recordIsEdited();
    }

    memoEdit() {
        this.memoTextEdited = true;
        this.domain.recordIsEdited();
    }

    findSkillLevel() {
        if (this.domain.viewOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == 'I' || this.record.businessUnit != this.userData.businessUnit) {
            //Do nothing
        } else {
            openSkillLevelFindForm(this);
            angular.element("#skillLevelQuery").modal("show");
        }
    }

    skillLevelFindFormGridClickOK(result) {
        this.record.skillLevel = result.skillLevel;
        angular.element("#skillLevelQuery").modal("hide");
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.memoEdit();
                    self.scope.$apply();
                }
            });
        };
        editorConfig.readOnly = 'vm.isMemoViewOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.memoText',
            "readOnly": 'vm.isMemoViewOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isMemoViewOnly() {
        return this.domain.viewOnly || !this.record || this.record.rstatus == 'I' || this.record.businessUnit != this.userData.businessUnit;
    }
}

export default TaskCodeFormViewController;
