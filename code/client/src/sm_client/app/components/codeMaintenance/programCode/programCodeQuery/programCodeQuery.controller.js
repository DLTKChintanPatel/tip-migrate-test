// LINT_TAG CE883C70F33500A8365944114E5E19B6095D92A014D9ED97B8D5F26A9F17F781
'use strict';
import $log from 'hlog';
import ProgramCodeController from '../programCode.controller'

class ProgramCodeQueryController extends ProgramCodeController {
    constructor(programCodeQueryService, dataService, $state, programcodedomain, $stateParams, $q, $scope, $location, $timeout, programcodeservice) {
        super(programCodeQueryService, dataService, $state, programcodedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.programCodeQueryService = programCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.programCodeService = programcodeservice;
        this.domain = programcodedomain;     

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
            programCode: this.domain.queryData.programCode,
            programDesc: this.domain.queryData.programDesc,
            appliesToFracas: this.domain.queryData.appliesToFracas ? this.domain.queryData.appliesToFracas == true ? "T" : "F" : null,
            useAutogenTraceInRi: this.domain.queryData.useAutogenTraceInRi ? this.domain.queryData.useAutogenTraceInRi == true ? "T" : "F" : null,
            useProgramMrbAppr: this.domain.queryData.useProgramMrbAppr ? this.domain.queryData.useProgramMrbAppr == true ? "T" : "F" : null,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getProgramCodeList( params )
            .then( data => {
                $log.info( 'getProgramCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.programCodes;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
  
}

export default ProgramCodeQueryController;
