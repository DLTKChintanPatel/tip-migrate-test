// LINT_TAG EB64870A3DE97C8F761199DA39595F95A391E57826DBDFDE42FCF78284DAC623

'use strict';
import ComponentController from './../../components.controller';
import Enums from './../../common/enums';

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

        this.domain.isScreenReadOnly = $stateParams && $stateParams.accessType && $stateParams.accessType == "E";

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

    saveData() {
        const tmCourseTemplate = this.domain.currentSelectedRecord;

        if ( tmCourseTemplate.followupSurveyReq === 'T' && !tmCourseTemplate.surveyFreq) {
            this.messageDialogBoxService.show(
                this.vari[0].FOLLOW_UP_FREQ_VAL_REQUIRED_IF_FOLLOW_UP_IS_CHECKED, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if ( tmCourseTemplate.courseDuration && !tmCourseTemplate.courseDurationType) {
            this.messageDialogBoxService.show(
                this.vari[0].DURATION_TYPE_REQUIRED_IF_COURSE_DURATION_POPULATED, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            const params = {
                tmCourseTemplate,
                businessUnit: this.userData.businessUnit,
                memoText: this.domain.memoText,
                memoTextEdited: this.domain.memoTextEdited,
            }
    
            return this.tmCourseTemplateService.saveUpdateTmCourseTemplate(params).then(data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.vari[0][data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord = data.tmCourseTemplate;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.tmCourseTemplate );
                        this.domain.tmCourseTemplateListData = angular.copy(this.domain.originalGridData);
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.tmCourseTemplate;
                    }
                    this.domain.saveCancel();
                }
            })

        }
    }

    deleteData() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    const params = {
                        tmCourseTemplate: {...this.domain.originalRecord, rstatus: "I"},
                        businessUnit: this.userData.businessUnit,
                        memoTextEdited: false,
                    }
            
                    return this.tmCourseTemplateService.saveUpdateTmCourseTemplate(params).then(data => {
                        if ( data.message ) {
                            this.messageDialogBoxService.show(this.vari[0][data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.domain.tmCourseTemplateListData.splice(
                                this.domain.tmCourseTemplateListData.indexOf(this.domain.currentSelectedRecord),
                                1
                            );
                            this.domain.saveCancel();
                        }
                    })
                }
            })
    }

    reactivateData() {
        const params = {
            tmCourseTemplate: {...this.domain.originalRecord, rstatus: "A"},
            memoTextEdited: false,
            businessUnit: this.userData.businessUnit
        }

        return this.tmCourseTemplateService.saveUpdateTmCourseTemplate(params).then(data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(this.vari[0][data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tmCourseTemplateListData.splice(
                    this.domain.tmCourseTemplateListData.indexOf(this.domain.currentSelectedRecord),
                    1
                );
                this.domain.saveCancel();
            }
        })
    }

    cancelData() {
        this.domain.currentSelectedRecord = Object.assign(this.domain.currentSelectedRecord, this.domain.originalRecord);
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
    }

    createNew() {
        this.domain.currentSelectedRecord = {
            tmCourseTemplatesPk: 0,
            budgetApproved: "F",
            attachmentGrp: 0,
            certificateReq: "F",
            courseId: "",
            followupSurveyReq: "F",
            gradeReq: "F",
            rstatus: "A",
            surveyReq: "F",
            testingReq: "F",
            refresherCourseOnly: "F"
        };
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        this.$state.go('app.tmcoursetemplate.tmcoursetemplatecourse');
    }
}

export default TmCourseTemplateController;
