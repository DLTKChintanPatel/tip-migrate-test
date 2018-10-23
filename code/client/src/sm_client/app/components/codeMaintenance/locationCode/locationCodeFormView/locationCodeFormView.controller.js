// LINT_TAG DC7C2BBFFCA55BCA85803500ECBC0AADF7AB522A1360DD4C2EDBDD5C724B49A8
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
                opportunityCount: 1
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            // if (self.record.opportunityCount !== undefined && self.record.opportunityCount !== null) {
            //     if (self.record.commRefNum && self.record.commRefNum != "") {
            //         self.saveData(self.record);
            //     } else {
            //         self.warningMessage = self.vari[0].ENTER_COMMODITY_CODE;
            //         self.warningMessOkClickAction = () => {
            //             setTimeout(() => { $('#commRefNum').focus(); }, 500);
            //         };
            //         angular.element('#warningMesslocationCodeFormView').modal('show');
            //     }
            // } else {
            //     self.warningMessage = self.vari[0].OPPORTUNITY_COUNT_MUST_BE_A_NUMBER;
            //     self.warningMessOkClickAction = () => {
            //         setTimeout(() => { $('#opportunityCount').focus(); }, 500);
            //     };
            //     angular.element('#warningMessLocationCodeFormView').modal('show');
            // }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
                opportunityCount: 1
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
