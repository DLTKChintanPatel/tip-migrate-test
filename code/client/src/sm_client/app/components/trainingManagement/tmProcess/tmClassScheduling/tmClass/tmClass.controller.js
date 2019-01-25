// LINT_TAG ACC241490AACD1DA42D0C777F143BD7A7768FD1FF00EF0A2A7349523E423EC00
'use strict';
import TmClassSchedulingController from '../tmClassScheduling.controller'
// import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';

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
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.record.plannedStartDate = this.frmtDateToDate( this.record.plannedStartDate );
            this.record.plannedEndDate = this.frmtDateToDate( this.record.plannedEndDate );
            this.record.dateModified = this.frmtDateToDate( this.record.dateModified );
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
                appliesToAm: "F",
                appliesToCa: "F",
                appliesToCh: "F",
                appliesToGt: "F",
                appliesToIp: "F",
                appliesToNc: "F",
                appliesToRi: "F",
                appliesToTm: "F",
                appliesToDm: "F",
                appliesToSn: "F",
                fromHost: "F",
                useLocToBinLocRel: "F",
                locateCode: "",
            }
        }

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
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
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
        this.domain.setCurrentModified();
    }

}

export default TmClassController;
