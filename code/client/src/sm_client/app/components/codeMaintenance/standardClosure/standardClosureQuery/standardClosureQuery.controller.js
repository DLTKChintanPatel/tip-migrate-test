// LINT_TAG 646749205754A1EEBC477BA4126B09F03376BF1040BBD8740337AC373B11E0DA
'use strict';
import $log from 'hlog';
import StandardClosureController from '../standardClosure.controller'

class StandardClosureQueryController extends StandardClosureController {
    constructor(standardClosureQueryService, dataService, $state, standardclosuredomain, $stateParams, $q, $scope, $location, $timeout, standardclosureservice) {
        super(standardClosureQueryService, dataService, $state, standardclosuredomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.standardClosureQueryService = standardClosureQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.standardClosureService = standardclosureservice;
        this.domain = standardclosuredomain;     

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
            shortDesc: this.domain.queryData.shortDesc,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getStandardClosureList( params )
            .then( data => {
                $log.info( 'getStandardClosureList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.closureRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
  
}

export default StandardClosureQueryController;
