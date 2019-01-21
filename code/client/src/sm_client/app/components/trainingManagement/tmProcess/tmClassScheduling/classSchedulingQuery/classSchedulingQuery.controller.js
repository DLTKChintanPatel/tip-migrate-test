// LINT_TAG 1E2353C829AEE868FDEAD9407775794758F0D41287D53E5D1963E0BE6421C0C9
'use strict';
import $log from 'hlog';
import TmClassSchedulingController from '../tmClassScheduling.controller';
// import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';

class ClassSchedulingQueryController extends TmClassSchedulingController {
    constructor ( classSchedulingQueryService, dataService, $state, tmclassschedulingdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super( 'classSchedulingQuery', dataService, tmclassschedulingdomain, classSchedulingQueryService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.classSchedulingQueryService = classSchedulingQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmclassschedulingdomain;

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
            locateCode: this.domain.queryData.locateCode,
            locateCodeDesc: this.domain.queryData.locateCodeDesc,
            primaryLocationContact: this.domain.queryData.primaryLocationContact,
            secondaryLocationContact: this.domain.queryData.secondaryLocationContact,
            alternateLocationContact: this.domain.queryData.alternateLocationContact,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
        };
        this.listLocationCodes( params )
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

export default ClassSchedulingQueryController;
