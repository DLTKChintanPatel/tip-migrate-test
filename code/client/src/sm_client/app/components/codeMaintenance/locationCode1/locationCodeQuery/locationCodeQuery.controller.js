// LINT_TAG 7D9896F6CB94CFEB8B135B76B6CB2E6AF902454121CBCB42EA1BD684CA7AF8B9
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
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    convertToTF(flag) {
        return flag === true ? 'T' : (flag === false ? 'F' : null);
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
            "useLocToBinLocRel":        this.convertToTF(this.domain.queryData.useLocToBinLocRel),
            "appliesToAm":              this.convertToTF(this.domain.queryData.appliesToAm),
            "appliesToCa":              this.convertToTF(this.domain.queryData.appliesToCa),
            "appliesToCh":              this.convertToTF(this.domain.queryData.appliesToCh),
            "appliesToDm":              this.convertToTF(this.domain.queryData.appliesToDm),
            "appliesToGt":              this.convertToTF(this.domain.queryData.appliesToGt),
            "appliesToTcm":             this.convertToTF(this.domain.queryData.appliesToTcm),
            "appliesToIp":              this.convertToTF(this.domain.queryData.appliesToIp),
            "appliesToNc":              this.convertToTF(this.domain.queryData.appliesToNc),
            "appliesToRi":              this.convertToTF(this.domain.queryData.appliesToRi),
            "appliesToSn":              this.convertToTF(this.domain.queryData.appliesToSn),
            "appliesToTm":              this.convertToTF(this.domain.queryData.appliesToTm),
            "queryLbu":                 this.domain.queryData.usingChildren
        };

        this.listLocationCodes(params)
            .then( data => {
                $log.info( 'listLocationCodes: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessLocationCodeQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.locCodeList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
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
