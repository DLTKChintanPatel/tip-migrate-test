// LINT_TAG E5DDDC89095863E70A8392483C2C9CA6BDCF096206DDCD3C41C84F6EA91F9935
'use strict';
import LocationCodeController from '../locationCode.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class LocationCodeFormViewController extends LocationCodeController {
    constructor(locationCodeFormViewService, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, locationcodeservice, messageDialogBoxService) {
        super(locationCodeFormViewService, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $compile, messageDialogBoxService);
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
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit":      this.userData.businessUnit,
                "appliesToAm":       "F",
                "appliesToCa":       "F",
                "appliesToCh":       "F",
                "appliesToGt":       "F",
                "appliesToIp":       "F",
                "appliesToNc":       "F",
                "appliesToRi":       "F",
                "appliesToTm":       "F",
                "appliesToDm":       "F",
                "appliesToSn":       "F",
                "appliesToIm":       "F",
                "fromHost":          "F",
                "useLocToBinLocRel": "F",
                "locateCode":        "",
            };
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
                "businessUnit":      self.userData.businessUnit,
                "appliesToAm":       "F",
                "appliesToCa":       "F",
                "appliesToCh":       "F",
                "appliesToGt":       "F",
                "appliesToIp":       "F",
                "appliesToNc":       "F",
                "appliesToRi":       "F",
                "appliesToTm":       "F",
                "appliesToDm":       "F",
                "appliesToSn":       "F",
                "appliesToIm":       "F",
                "fromHost":          "F",
                "useLocToBinLocRel": "F",
                "locateCode":        "",
            };
            self.domain.recordEdited = true;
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

    openLoginIdForm(contact) {
        this.contactLoginFind = contact;
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRow) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRow && selectedRow[0].loginId) {
            this.domain.recordIsEdited();
            if (this.contactLoginFind == "primary") {
                this.record.primaryLocationContact = selectedRow[0].loginId;
            }
            if (this.contactLoginFind == "secondary") {
                this.record.secondaryLocationContact = selectedRow[0].loginId;
            }
            if (this.contactLoginFind == "alternate") {
                this.record.alternateLocationContact = selectedRow[0].loginId;
            }
        }
    }

    showWarning() {
        this.warningMessage = this.vari[0].ENTER_LOCATION_CODE;
        this.warningMessOkClickAction = function() {
            setTimeout(() => {
                $('#locateCode').focus();
            }, 500);
        };
        this.warningMessOkClick = this.warningMessOkClickAction;
        angular.element('#warningMessLocationCodeFormView').modal('show');
    }
}

export default LocationCodeFormViewController;
