// LINT_TAG EE04C75C042DBBF6A27546EAE8AB2AC611CB99B2D269754E631CB3C57F9A24BF
'use strict';
import $log from 'hlog';
import LocationCodeController from '../locationCode.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class LocationCodeQueryController extends LocationCodeController {
    constructor(locationCodeQueryService, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $location, $timeout, locationcodeservice) {
        super(locationCodeQueryService, dataService, $state, locationcodedomain, $stateParams, $q, $scope);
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

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            commRefNum: this.domain.queryData.commRefNum ? this.domain.queryData.commRefNum : null,
            commDesc: this.domain.queryData.commDesc ? this.domain.queryData.commDesc : null,
            loginId: this.domain.queryData.loginId ? this.domain.queryData.loginId : null,
            clauseCode: this.domain.queryData.clauseCode ? this.domain.queryData.clauseCode : null,
            opportunityCount: this.domain.queryData.opportunityCount,
            RStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
        };
        this.listLocationCodes( params )
            .then( data => {
                $log.info( 'listLocationCodes: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessLocationCodeQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.commCodeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listLocationCodes( params ) {
        return this.dataService.listLocationCodes(params).then(result => result.data);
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
                this.domain.queryData.primaryLocationContact = selectedRow[0].loginId;
            }
            if(this.contactLoginFind == "secondary"){
                this.domain.queryData.secondaryLocationContact = selectedRow[0].loginId;
            }
            if(this.contactLoginFind == "alternate"){
                this.domain.queryData.alternateLocationContact = selectedRow[0].loginId;
            }
            
        }
    }
}

export default LocationCodeQueryController;
