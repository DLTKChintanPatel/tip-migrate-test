// LINT_TAG B0E8BA71CB25B5FD2210957FF4A4137E796D7292610499DE3EF2AD911D1ABFB5
'use strict';
import $log from 'hlog';
import TmTrainingTypeController from '../tmTrainingType.controller';

class TmTrainingTypeQueryController extends TmTrainingTypeController {
    constructor(tmTrainingTypeQueryService, dataService, $state, tmtrainingtypedomain, $stateParams, $q, $scope, $location, $timeout, tmtrainingtypeservice, messageDialogBoxService) {
        super(tmTrainingTypeQueryService, dataService, $state, tmtrainingtypedomain, $stateParams, $q, $scope, messageDialogBoxService);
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
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "trainingType":     this.domain.queryData.trainingType,
            "trainingTypeDesc": this.domain.queryData.trainingTypeDesc,
            "rStatus":          this.domain.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
            "queryLbu":         this.domain.usingChildren
        };
        this.dataService.getTmTrainingTypeList( params )
            .then( data => {
                $log.info( 'getTmTrainingTypeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.trainingTypeList;
                    this.domain.currentGridResults = data.data.trainingTypeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default TmTrainingTypeQueryController;
