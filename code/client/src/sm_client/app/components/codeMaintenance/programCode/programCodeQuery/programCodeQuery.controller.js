// LINT_TAG 9A86AE9ADFCB234486FA69566ADD2148993F5D2C676EF03EAFFAD69446BCB074
'use strict';
import $log from 'hlog';
import ProgramCodeController from '../programCode.controller';

class ProgramCodeQueryController extends ProgramCodeController {
    constructor(programCodeQueryService, dataService, $state, programcodedomain, $stateParams, $q, $scope, $location, $timeout, programcodeservice, messageDialogBoxService) {
        super(programCodeQueryService, dataService, $state, programcodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.programCodeQueryService = programCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.programCodeService = programcodeservice;
        this.domain = programcodedomain;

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

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "programCode":         this.domain.queryData.programCode,
            "programDesc":         this.domain.queryData.programDesc,
            "appliesToFracas":     this.domain.queryData.appliesToFracas == true ? "T" : this.domain.queryData.appliesToFracas == false ? "F" : null,
            "useAutogenTraceInRi": this.domain.queryData.useAutogenTraceInRi == true ? "T" : this.domain.queryData.useAutogenTraceInRi == false ? "F" : null,
            "useProgramMrbAppr":   this.domain.queryData.useProgramMrbAppr == true ? "T" : this.domain.queryData.useProgramMrbAppr == false ? "F" : null,
            "rStatus":             this.domain.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "queryLbu":            this.domain.queryData.usingChildren
        };
        this.dataService.getProgramCodeList( params )
            .then( data => {
                $log.info( 'getProgramCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.programCodes;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default ProgramCodeQueryController;
