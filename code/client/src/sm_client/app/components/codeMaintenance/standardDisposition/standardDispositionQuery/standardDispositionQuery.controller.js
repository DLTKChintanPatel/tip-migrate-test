// LINT_TAG CF63D0F83F776733B818355F957A99E12583C17B01188BD8FED9B7B28A6EED38
'use strict';
import $log from 'hlog';
import StandardDispositionController from '../standardDisposition.controller'

class StandardDispositionQueryController extends StandardDispositionController {
    constructor(standardDispositionQueryService, dataService, $state, standarddispositiondomain, $stateParams, $q, $scope, $location, $timeout, standarddispositionservice) {
        super(standardDispositionQueryService, dataService, $state, standarddispositiondomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.standardDispositionQueryService = standardDispositionQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.standardDispositionService = standarddispositionservice;
        this.domain = standarddispositiondomain;     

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
        this.dataService.getStandardDispositionList( params )
            .then( data => {
                $log.info( 'getStandardDispositionList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.dispositionRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
  
}

export default StandardDispositionQueryController;
