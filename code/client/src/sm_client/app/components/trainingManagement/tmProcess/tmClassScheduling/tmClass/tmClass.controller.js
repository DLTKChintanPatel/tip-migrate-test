// LINT_TAG 5D1D05997BC76BA45632407ED29360C69D27B632D6072C71D41148BB88A27F47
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
            if (self.record.locateCode && self.record.locateCode != "") {
                self.saveData(self.record);
            } else {
                self.showWarning();
            } 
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
                businessUnit: self.userData.businessUnit,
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
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessLocationCodeFormView').modal('show');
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
    
    showWarning(){
        this.warningMessage = this.vari[0].ENTER_LOCATION_CODE;
        this.warningMessOkClickAction = function(){
            setTimeout(() => { $('#locateCode').focus(); }, 500);
        };
        this.warningMessOkClick = this.warningMessOkClickAction;
        angular.element('#warningMessLocationCodeFormView').modal('show');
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
