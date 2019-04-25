// LINT_TAG 1AB8BCAA5387372900B8467EED7D56FEEDC45BE5E53E58AADCE16730AFAA20E3
'use strict';
import TmClassSchedulingController from '../tmClassScheduling.controller'
import { openSkillLevelFindForm } from '../../../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openCourseTemplateFindForm } from '../../../../common/courseTemplateFindForm/courseTemplateFindForm.controller';
import { openPersonnelIdFindForm } from '../../../../common/personnelIdFindForm/personnelIdFindForm.controller';

class TmClassController extends TmClassSchedulingController {
    constructor ( tmClassService, dataService, $state, tmclassschedulingdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super( 'tmClass', dataService, tmclassschedulingdomain, tmClassService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmClassService = tmClassService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmclassschedulingdomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if(this.domain.currentSelectedRecord){
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.convertDate(this.record);
        }

        this.getTrainingMethodList();
        this.getRoomSetupList();
        this.getFollowupFrequencyList();
        this.durationTypeList = ["H","D","W","M","Y"];

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.record);
        } );

        $scope.$on( 'ERROR_ON_SAVE', function ( event, arg ) {
            self.warningMessage = self.vari[0][arg];
         } ); 


        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.currentSelectedRecord =angular.copy(self.domain.originalRecord);
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.convertDate(self.record);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {

        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.convertDate(self.record);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessTmClass').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );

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
            .getTmTrainingMethodList({businessUnit: this.userData.businessUnit})
            .then(result => result.data)
            .then(data => {
                this.domain.trainingMethodList = data.trainingMethodList.map(item => item.trainingMethod) || [];
            });
    }

    getRoomSetupList() {
        this.dataService
            .getTmRoomSetupList({businessUnit: this.userData.businessUnit})
            .then(result => result.data)
            .then(data => {
                this.domain.roomSetupList = data.roomSetupList.map(item => item.roomSetup) || [];
            });
    }

    getFollowupFrequencyList() {
        this.dataService
            .getTmSurveyFollowUpFreqList({businessUnit: this.userData.businessUnit})
            .then(result => result.data)
            .then(data => {
                this.domain.followUpFrequencyList = data.surveyFollowUpList.map(item => item.surveyFreq) || [];
            });
    }

    convertDate(record){
        if(record){
            this.record.plannedStartDate = this.frmtDateToDate( record.plannedStartDate );
            this.record.plannedEndDate = this.frmtDateToDate( record.plannedEndDate );
            this.record.dateModified = this.frmtDateToDate( record.dateModified );
        }
    }

    openLoginIdForm(contact){
        this.contactLoginFind = contact;
        angular.element("#loginIdQuery").modal("show")
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRow){
        angular.element('#loginIdQuery').modal('hide');
        if(selectedRow && selectedRow[0].loginId){
            if(this.contactLoginFind == "primary"){
                this.record.primaryLocationContact = selectedRow[0].loginId;
            }
            if(this.contactLoginFind == "secondary"){
                this.record.secondaryLocationContact = selectedRow[0].loginId;
            }
            if(this.contactLoginFind == "alternate"){
                this.record.alternateLocationContact = selectedRow[0].loginId;
            }
            
        }
    }

    classPurposeAttachments ( attachmentGrp ) {
        $log.info( "classPurposeAttachments: ", attachmentGrp );
        this.domain.currentRecord.attachmentGrp = attachmentGrp;
        this.domain.currentRecord.isFaiAttachmentRevised = 'T';
        this.valChanged();
    }

    instructorCommentsAttachments ( attachmentGrp ) {
        $log.info( "instructorCommentsAttachments: ", attachmentGrp );
        this.domain.currentRecord.attachmentGrp2 = attachmentGrp;
        this.domain.currentRecord.isFaiAttachmentRevised = 'T';
        this.valChanged();
    }

    valChanged () {
        this.domain.recordIsEdited();
    }

    openSkillLevelFindFormModal(){
        angular.element("#skillLevelQuery").modal("show");
        openSkillLevelFindForm(this, "TM", false)
    }

    skillLevelFindFormGridClickOK(selectedRowData){
        if(selectedRowData){
            this.record.skillLevel= selectedRowData.skillLevel;
            this.valChanged();
        }
    }

    openCourseTemplateFindFormModal(){
        angular.element("#courseTemplateQuery").modal("show");
        openCourseTemplateFindForm(this, false);
    }

    courseTemplateFindFormGridClickOK(selectedRow){
        if(selectedRow){
            this.record.courseId = selectedRow.courseId
            this.valChanged();
        }
    }

    openPersonnelIdFindFormModal(){
        angular.element("#personnelIdQuery").modal("show");
        openPersonnelIdFindForm(this, false);
    }

    personnelIdFindFormGridClickOK(selectedRow){
        if(selectedRow){
            this.record.instructorId = selectedRow.personnelId
            this.valChanged();
        }
    }


}

export default TmClassController;
