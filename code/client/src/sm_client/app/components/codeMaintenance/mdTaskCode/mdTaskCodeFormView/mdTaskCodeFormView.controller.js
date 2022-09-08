// LINT_TAG 96FBC1EFEEDD7BDBA9A6E0FB8E2F8C3F120070473706A1325FB70EC2D44C92DE
'use strict';
import $log from 'hlog';
import MDTaskCodeController from '../mdTaskCode.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class MDTaskCodeFormViewController extends MDTaskCodeController {
    constructor(mdTaskCodeFormViewService, dataService, $state, mdTaskCodeDomain, $stateParams, $q, $scope, $timeout, $location, mdTaskCodeService, messageDialogBoxService) {
        super('mdTaskCodeFormView', dataService, mdTaskCodeDomain, mdTaskCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.mdTaskCodeFormViewService = mdTaskCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.memoText = "";
        this.record = {};
        this.memoTextEdited = false;
        this.domain.disableNavigation = false;
        this.domain.disableDelete = false;

        let self = this;
        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewTaskCodeRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewTaskCodeRecord());
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });

        $scope.$on('SAVE_CHANGES', (event) => {
            this.saveData();
        });
    }

    setAttachmentConfig() {
        this.mdTaskCodeAttachSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly || this.domain.currentSelectedRecord.rstatus == 'I' || this.record.businessUnit != this.userData.businessUnit,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  true,
            "businessUnit":        this.record.businessUnit,
            "attachmentGrp":       this.record.attachGrpTaskPlan,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.mdTaskCodeAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.mdTaskCodeAttachSettings ];
    }

    getNewTaskCodeRecord() {
        return {
            "businessUnit":             this.userData.businessUnit,
            "appliesToDM":              this.domain.fromModule == 'DM' ? 'T' : 'F',
            "taskPlanCompletion":       "P",
            "revisedBy":                this.userData.loginId,
            "appliesToAPQ":             this.domain.fromModule == 'APQ' ? 'T' : 'F',
            "header":                   'F',
            "riskAssesmentRequired":    'F',
            "alwScheduleStatImpactApq": 'F',
            "taskApprovalRequired":     'F'
            // whoModified: this.userData.loginId,
            // dateModifiedValue: have to add
        };
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            this.record.appliesToDM = this.record.appliesToDM == 'T' ? true : false;
            this.record.appliesToAPQ = this.record.appliesToAPQ == 'T' ? true : false;
            this.record.appliesToCM = this.record.appliesToCM == 'T' ? true : false;
            this.record.header = this.record.header == 'T' ? true : false;
            this.record.riskAssesmentRequired = this.record.riskAssesmentRequired == 'T' ? true : false;
            this.record.alwScheduleStatImpactApq = this.record.alwScheduleStatImpactApq == 'T' ? true : false;
            this.record.taskApprovalRequired = this.record.taskApprovalRequired == 'T' ? true : false;
            if (this.record.rstatus != "I" && this.userData.menuAccessMap.MDfrmGTaskCodes953 && this.userData.menuAccessMap.MDfrmGTaskCodes953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
            this.setAttachmentConfig();
            this.getMemoText();
        }, 0);
    }

    validationCheck() {
        let validate = true;
        if (!this.record.taskCode) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_TASK_CODE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_TASK_CODE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_TASK_CODE_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            validate = false;
        }
        return validate;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        let params = {
            "gtaskCode": {
                ...this.record,
                "rstatus":                  this.domain.newRecord ? 'A' : this.record.rstatus,
                "appliesToDM":              this.record.appliesToDM == true ? 'T' : 'F',
                "appliesToAPQ":             this.record.appliesToAPQ == true ? 'T' : 'F',
                "appliesToCM":              this.record.appliesToCM == true ? 'T' : 'F',
                "header":                   this.record.header == true ? 'T' : 'F',
                "riskAssesmentRequired":    this.record.riskAssesmentRequired == true ? 'T' : 'F',
                "taskPlanCompletion":       this.record.taskPlanCompletion,
                "alwScheduleStatImpactApq": this.record.alwScheduleStatImpactApq == true ? 'T' : 'F',
                "taskApprovalRequired":     this.record.taskApprovalRequired == true ? 'T' : 'F',
            },
            "businessUnit":    this.userData.businessUnit,
            "taskPlanUpdated": this.prevMemoText == this.memoText ? false : true,
            "taskPlanText":    this.memoText,
            "isNew":           this.domain.newRecord
        };

        this.mdTaskCodeService.updateSaveMdTaskCode(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                //DUPLICATE_RECORD_IN_OTHER_BU
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].TASK_CODE);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.gtaskCode) {
                this.domain.currentSelectedRecord = data.gtaskCode;
                let index = this.domain.originalGridData.findIndex(item => item.taskCode == this.domain.currentSelectedRecord.taskCode);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.taskCode == this.domain.currentSelectedRecord.taskCode);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                this.domain.createMapSource();
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
            }
        });
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.domain.recordEdited) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getMemoText() {
        this.memoTextEdited = false;
        if (this.record.taskPlanMtsn && this.record.taskPlanMtsn > 0) {
            let params = {
                "rStatus":      "A",
                "mtsn":         this.record.taskPlanMtsn,
                "moduleType":   "G",
                "businessUnit": this.record.businessUnit
            };
            this.dataService.getMemo(params)
                .then(data => {
                    $log.info('getMemoText: ', data);
                    if (data.data.message) {
                        this.scope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.memoText = data.data.memoHtml;
                        this.prevMemoText = data.data.memoHtml;
                    }
                });
        } else {
            this.memoText = "";
        }
    }

    saveTaskCodeAttachments(attachmentGrp) {
        this.record.attachGrpTaskPlan = attachmentGrp;
        this.dataModified();
    }

    memoEdit() {
        this.memoTextEdited = true;
        this.dataModified();
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function (delta, oldDelta, source) {
                if (source == 'user') {
                    self.memoEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.isMemoReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.memoText',
            "readOnly": 'vm.isMemoReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isMemoReadOnly() {
        return this.domain.isScreenReadOnly || this.domain.currentSelectedRecord.rstatus == 'I' || this.record.businessUnit != this.userData.businessUnit;
    }

    appliesToAPQChanged() {
        this.dataModified();
        this.record.riskAssesmentRequired = this.record.appliesToAPQ ? this.record.riskAssesmentRequired : false;
        this.record.alwScheduleStatImpactApq = this.record.appliesToAPQ ? this.record.alwScheduleStatImpactApq : false;
        this.record.taskApprovalRequired = this.record.appliesToAPQ ? this.record.taskApprovalRequired : false;
        this.record.header = this.record.appliesToAPQ ? this.record.header : false;
    }

    appliesToCMChanged() {
        this.dataModified();
    }

    disableTaskCompletion() {
        return this.domain.isScreenReadOnly || !this.record.appliesToDM;
    }

    headerChanged() {
        this.dataModified();
        this.record.riskAssesmentRequired = this.record.header ? false : this.record.riskAssesmentRequired ;
        this.record.taskApprovalRequired = this.record.header ? false : this.record.taskApprovalRequired ;
    }
}

export default MDTaskCodeFormViewController;
