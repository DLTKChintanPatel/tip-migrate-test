// LINT_TAG 77321D3F3A9785A9DBCCEB90A1E1FA8672739C89165C51CB817ADCB2D5B3BB3E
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
