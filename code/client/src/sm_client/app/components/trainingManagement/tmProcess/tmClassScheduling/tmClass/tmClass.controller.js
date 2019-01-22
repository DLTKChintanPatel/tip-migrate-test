// LINT_TAG 5CDACEA48104D204A8DA0D5EEC41C208EA42116A74FD9AE7441F93FB59E106B6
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



}

export default TmClassController;
