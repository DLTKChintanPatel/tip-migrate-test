// LINT_TAG B2DED7ED5FE4CE56559FC26EE3CAB001976D00BD72894AEB99BFB983CF72E9F3
'use strict';
import $log from 'hlog';
import LocationCodeController from '../locationCode.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class LocationCodeQueryController extends LocationCodeController {
    constructor(locationCodeQueryService, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, locationcodeservice, messageDialogBoxService) {
        super(locationCodeQueryService, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $compile, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.locationCodeQueryService = locationCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.locationCodeService = locationcodeservice;
        this.domain = locationcodedomain;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "locateCode":               this.domain.queryData.locateCode,
            "locateCodeDesc":           this.domain.queryData.locateCodeDesc,
            "primaryLocationContact":   this.domain.queryData.primaryLocationContact,
            "secondaryLocationContact": this.domain.queryData.secondaryLocationContact,
            "alternateLocationContact": this.domain.queryData.alternateLocationContact,
            "rStatus":                  this.domain.active == true ? "A" : "I",
            "businessUnit":             this.userData.businessUnit,
        };

        if (this.domain.queryData.appliesToIm === true) {
            params.appliesToIm = 'T';
        } else if (this.domain.queryData.appliesToIm === false) {
            params.appliesToIm = 'F';
        }

        this.listLocationCodes(params)
            .then( data => {
                $log.info( 'listLocationCodes: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessLocationCodeQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.locCodeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listLocationCodes( params ) {
        return this.dataService.listLocationCodes(params).then(result => result.data);
    }

    openLoginIdForm(contact) {
        this.contactLoginFind = contact;
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRow) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRow && selectedRow[0].loginId) {
            if (this.contactLoginFind == "primary") {
                this.domain.queryData.primaryLocationContact = selectedRow[0].loginId;
            }
            if (this.contactLoginFind == "secondary") {
                this.domain.queryData.secondaryLocationContact = selectedRow[0].loginId;
            }
            if (this.contactLoginFind == "alternate") {
                this.domain.queryData.alternateLocationContact = selectedRow[0].loginId;
            }
        }
    }
}

export default LocationCodeQueryController;
