// LINT_TAG 373B4EDE5E3E4890227E6BDE4A20FF0EC999BB060FABADE05F17B620E0CC5297
'use strict';
import LocationCodeController from '../locationCode.controller'
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class LocationCodeFormViewController extends LocationCodeController {
    constructor(locationCodeFormViewService, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $location, $timeout, locationcodeservice) {
        super(locationCodeFormViewService, dataService, $state, locationcodedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.locationCodeFormViewService = locationCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.locationCodeService = locationcodeservice;
        this.domain = locationcodedomain;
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
                self.warningMessage = self.vari[0].ENTER_LOCATION_CODE;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#locateCode').focus(); }, 500);
                };
                angular.element('#warningMesslocationCodeFormView').modal('show');
            } 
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

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if(action) {
            action();
        }
    }

}

export default LocationCodeFormViewController;
