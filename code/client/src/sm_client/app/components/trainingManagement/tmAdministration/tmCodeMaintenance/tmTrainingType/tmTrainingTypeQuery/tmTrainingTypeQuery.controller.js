// LINT_TAG 25B2FC8467531BC4EB2564A39BAC9739CF819AC4300988F41D1868633B7C5F34
'use strict';
import $log from 'hlog';
import TmTrainingTypeController from '../tmTrainingType.controller';

class TmTrainingTypeQueryController extends TmTrainingTypeController {
    constructor(tmTrainingTypeQueryService, dataService, $state, tmtrainingtypedomain, $stateParams, $q, $scope, $location, $timeout, tmtrainingtypeservice) {
        super(tmTrainingTypeQueryService, dataService, $state, tmtrainingtypedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmTrainingTypeQueryService = tmTrainingTypeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmTrainingTypeService = tmtrainingtypeservice;
        this.domain = tmtrainingtypedomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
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
            "trainingType":     this.domain.queryData.trainingType,
            "trainingTypeDesc": this.domain.queryData.trainingTypeDesc,
            "rStatus":          this.domain.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit
        };
        this.dataService.getTmTrainingTypeList( params )
            .then( data => {
                $log.info( 'getTmTrainingTypeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.trainingTypeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default TmTrainingTypeQueryController;
