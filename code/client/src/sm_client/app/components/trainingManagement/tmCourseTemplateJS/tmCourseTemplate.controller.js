// LINT_TAG 68E8F77AAF35421B796600E281ACCDCA9D26D2C6EAD4DE5977E3F45FB690540D

'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';
import Enums from './../../common/enums';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class TmCourseTemplateController extends ComponentController {
    constructor ( name, dataService, tmCourseTemplateDomain, tmCourseTemplateService, $state, $stateParams, $q, $scope, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope );
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = tmCourseTemplateDomain;
        this.Scope = $scope;
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmCourseTemplateService = tmCourseTemplateService;
        this.enums = new Enums();
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];

        super.activate();

        $scope.$on( 'tip:logout', () => {
            $log.info( "tmCourseTemplate tip:logout" );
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

        let self = this;
    }

    disableNext() {
        return this.domain.recordEdited || !this.domain.currentTmCourseTemplateGridResults || !this.domain.currentTmCourseTemplateGridResults.length || this.domain.currentRecordIndex == this.domain.currentTmCourseTemplateGridResults.length - 1;
    }

    disablePrev() {
        return this.domain.recordEdited || !this.domain.currentTmCourseTemplateGridResults || !this.domain.currentTmCourseTemplateGridResults.length || !this.domain.currentRecordIndex;
    }

    prevRecord() {
        if (this.domain.currentTmCourseTemplateGridResults && this.domain.currentTmCourseTemplateGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentTmCourseTemplateGridResults && this.domain.currentTmCourseTemplateGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentTmCourseTemplateGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentTmCourseTemplateGridResults && this.domain.currentTmCourseTemplateGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentTmCourseTemplateGridResults && this.domain.currentTmCourseTemplateGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentTmCourseTemplateGridResults.length - 1;
            this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.originalRecord = angular.copy(this.domain.currentSelectedRecord);
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
        this.domain.newRecord = false;
        // this.setAccess();
        this.Scope.$broadcast('RECORD_CHANGED');
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.currentSelectedRecord = this.domain.originalRecord && !this.objectIsEmpty(this.domain.originalRecord) ?
                Object.assign(this.domain.currentSelectedRecord, this.domain.originalRecord) :  {};
            this.domain.recordEdited = false;
            this.domain.saveDataDisable = true;
            this.domain.newRecord = false;
            this.Scope.$broadcast('RECORD_CHANGED');
        });
    }

    saveData() {
        const tmCourseTemplate = this.domain.currentSelectedRecord;
        if (this.isNullOrEmptyString(tmCourseTemplate.courseId)) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_COURSE_ID, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if ( tmCourseTemplate.followupSurveyReq === 'T' && !tmCourseTemplate.surveyFreq) {
            this.messageDialogBoxService.show(this.vari[0].FOLLOW_UP_FREQ_VAL_REQUIRED_IF_FOLLOW_UP_IS_CHECKED, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if ( tmCourseTemplate.courseDuration && !tmCourseTemplate.courseDurationType) {
            this.messageDialogBoxService.show(this.vari[0].DURATION_TYPE_REQUIRED_IF_COURSE_DURATION_POPULATED, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                const params = {
                    tmCourseTemplate,
                    "businessUnit":   this.userData.businessUnit,
                    "memoText":       this.domain.memoText,
                    "memoTextEdited": this.domain.memoTextEdited,
                };

                return this.tmCourseTemplateService.saveUpdateTmCourseTemplate(params).then(data => {
                    if ( data.message ) {
                        if (data.tmSetupValidationFailed) {
                            this.handleTmSetupValidationFailures(data.message);
                        } else {
                            this.messageDialogBoxService.show(this.vari[0][data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        this.domain.currentSelectedRecord = data.tmCourseTemplate;
                        if ( this.domain.newRecord == true ) {
                            this.domain.originalGridData.push( data.tmCourseTemplate );
                            this.domain.tmCourseTemplateListData = angular.copy(this.domain.originalGridData);
                            this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                            this.domain.currentTmCourseTemplateGridResults.push(data.tmCourseTemplate);
                            this.domain.newRecord = false;
                            this.setRecord(data.tmCourseTemplate);
                        } else {
                            this.domain.originalGridData[this.domain.currentRecordIndex] = data.tmCourseTemplate;
                            this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex] = data.tmCourseTemplate;
                        }
                        this.domain.saveCancel();
                    }
                });
            });
        }
    }

    handleTmSetupValidationFailures(failureMessage) {
        let failMap = JSON.parse(failureMessage);
        let failsThatRequiresPrevention = Object.keys(failMap)
            .map(field => ({ field, "validation": failMap[field] }))
            .filter(fail => fail.validation == 'V');
        if (failsThatRequiresPrevention.length) {
            let labelForFields = {
                "surveyFreq":     "FOLLOW_UP_FREQUENCY",
                "roomSetup":      "ROOM_SETUP",
                "trainingMethod": "TRAINING_METHOD"
            };
            this.showTmSetupValidationPreventWarning(failsThatRequiresPrevention[0].field, labelForFields[failsThatRequiresPrevention[0].field]);
        }
    }

    showTmSetupValidationPreventWarning(field, label) {
        let message = this.getVariMessage("ENTER_VALID_VARIABLE");
        message = message.replace("%1%", this.getVariMessage(label));
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(() => $("#" + field).trigger('focus'));
    }

    deleteData() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    const params = {
                        "tmCourseTemplate": { ...this.domain.originalRecord, "rstatus": "I" },
                        "businessUnit":     this.userData.businessUnit,
                        "memoTextEdited":   false,
                    };

                    return this.tmCourseTemplateService.saveUpdateTmCourseTemplate(params).then(data => {
                        if ( data.message ) {
                            this.messageDialogBoxService.show(this.vari[0][data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.domain.originalGridData.splice(this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord), 1);
                            this.domain.tmCourseTemplateListData.splice(this.domain.tmCourseTemplateListData.indexOf(this.domain.currentSelectedRecord), 1);
                            let deletedRecordIndex = this.domain.currentTmCourseTemplateGridResults.indexOf(this.domain.currentSelectedRecord);
                            this.domain.currentTmCourseTemplateGridResults.splice(deletedRecordIndex, 1);
                            if (this.domain.currentTmCourseTemplateGridResults.length > 0) {
                                this.domain.currentRecordIndex = deletedRecordIndex > 0 ? deletedRecordIndex - 1 : 0;
                                this.setRecord(this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex]);
                            } else {
                                this.setRecord({});
                            }
                            this.domain.saveCancel();
                            this.$state.go( "app.tmcoursetemplate.tmcoursetemplatelist", {},  { "reload": 'app.tmcoursetemplate.tmcoursetemplatelist' } );
                        }
                    });
                }
            });
    }

    reactiveCourseTemplateRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].COURSE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.reactivateData();
            }
        });
    }

    reactivateData() {
        const params = {
            "tmCourseTemplate": { ...this.domain.originalRecord, "rstatus": "A" },
            "memoTextEdited":   false,
            "businessUnit":     this.userData.businessUnit
        };

        return this.tmCourseTemplateService.saveUpdateTmCourseTemplate(params).then(data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(this.vari[0][data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tmCourseTemplateListData.splice(this.domain.tmCourseTemplateListData.indexOf(this.domain.currentSelectedRecord),
                    1);
                this.domain.saveCancel();
                this.$state.go( "app.tmcoursetemplate.tmcoursetemplatelist", {},  { "reload": 'app.tmcoursetemplate.tmcoursetemplatelist' } );
            }
        });
    }

    createNew() {
        this.domain.currentSelectedRecord = {
            "tmCourseTemplatesPk": 0,
            "budgetApproved":      "F",
            "attachmentGrp":       0,
            "certificateReq":      "F",
            "courseId":            "",
            "followupSurveyReq":   "F",
            "gradeReq":            "F",
            "rstatus":             "A",
            "surveyReq":           "F",
            "testingReq":          "F",
            "refresherCourseOnly": "F",
            "businessUnit":        this.userData.businessUnit
        };
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        $("#coursePurposeMemo").html('');
        this.domain.memoText = "";
        this.$state.go('app.tmcoursetemplate.tmcoursetemplatecourse', {}, { "reload": "app.tmcoursetemplate.tmcoursetemplatecourse" });
    }
}

export default TmCourseTemplateController;
