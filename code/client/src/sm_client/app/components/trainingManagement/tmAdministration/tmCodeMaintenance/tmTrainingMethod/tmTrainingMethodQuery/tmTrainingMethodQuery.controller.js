// LINT_TAG BF2EC079A909D97F6695333B9847FAF1D49908CA2513B30E05524BC58A74F13B
'use strict';
import $log from 'hlog';
import TmTrainingMethodController from '../tmTrainingMethod.controller';

class TmTrainingMethodQueryController extends TmTrainingMethodController {
    constructor(tmTrainingMethodQueryService, dataService, $state, tmtrainingmethoddomain, $stateParams, $q, $scope, $location, $timeout, tmtrainingmethodservice, messageDialogBoxService) {
        super(tmTrainingMethodQueryService, dataService, $state, tmtrainingmethoddomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmTrainingMethodQueryService = tmTrainingMethodQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmTrainingMethodService = tmtrainingmethodservice;
        this.domain = tmtrainingmethoddomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "trainingMethod":     this.domain.queryData.trainingMethod,
            "trainingMethodDesc": this.domain.queryData.trainingMethodDesc,
            "rStatus":            this.domain.active == true ? "A" : "I",
            "businessUnit":       this.userData.businessUnit,
            "queryLbu":           this.domain.usingChildren
        };
        this.dataService.getTmTrainingMethodList( params )
            .then( data => {
                $log.info( 'getTmTrainingMethodList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.trainingMethodList;
                    this.domain.currentGridResults = data.data.trainingMethodList;
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = new Date(item.dateRevised);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default TmTrainingMethodQueryController;
