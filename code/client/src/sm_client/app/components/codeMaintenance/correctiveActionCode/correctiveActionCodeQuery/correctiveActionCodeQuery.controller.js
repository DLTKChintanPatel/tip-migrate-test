// LINT_TAG FA124F3F560356468BC548C90FCAEBB398CFC84B70B5FCD75751598578DEDB57
'use strict';
import $log from 'hlog';
import CorrectiveActionCodeController from '../correctiveActionCode.controller'

class CorrectiveActionCodeQueryController extends CorrectiveActionCodeController {
    constructor(correctiveActionCodeQueryService, dataService, $state, correctiveactioncodedomain, $stateParams, $q, $scope, $location, $timeout, correctiveactioncodeservice) {
        super(correctiveActionCodeQueryService, dataService, $state, correctiveactioncodedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.correctiveActionCodeQueryService = correctiveActionCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.correctiveActionCodeService = correctiveactioncodeservice;
        this.domain = correctiveactioncodedomain;     

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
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
            correctCode: this.domain.queryData.correctCode,
            correctLongDesc: this.domain.queryData.correctLongDesc,
            ncTrace: this.domain.queryData.ncTrace,
            caTrace: this.domain.queryData.caTrace,
            chTrace: this.domain.queryData.chTrace,
            appliesToFracas: this.domain.queryData.appliesToFracas,
            appliesToSpr: this.domain.queryData.appliesToSpr,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getCorrectiveActionCodeList( params )
            .then( data => {
                $log.info( 'getCorrectiveActionCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.correctiveRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
  
}

export default CorrectiveActionCodeQueryController;
