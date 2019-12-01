// LINT_TAG ABA1957EF3994D8D89D509085AEDE74B901D5CA19E8B5CC2D32CB15B262F5E14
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
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "trainingMethod":     this.domain.queryData.trainingMethod,
            "trainingMethodDesc": this.domain.queryData.trainingMethodDesc,
            "rStatus":            this.domain.active == true ? "A" : "I",
            "businessUnit":       this.userData.businessUnit
        };
        this.dataService.getTmTrainingMethodList( params )
            .then( data => {
                $log.info( 'getTmTrainingMethodList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.trainingMethodList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default TmTrainingMethodQueryController;
