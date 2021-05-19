// LINT_TAG 33CF41CE451446088ED8773A938864D9F98BE68819686D27AF323606147B90A6
'use strict';
import $log from 'hlog';
import DetectionControlController from '../detectionControl.controller';

class DetectionControlQueryController extends DetectionControlController {
    constructor(detectionControlQueryService, dataService, $state, detectioncontroldomain, $stateParams, $q, $scope, $location, $timeout, detectioncontrolservice, messageDialogBoxService) {
        super(detectionControlQueryService, dataService, $state, detectioncontroldomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.detectionControlQueryService = detectionControlQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.detectionControlService = detectioncontrolservice;
        this.domain = detectioncontroldomain;

        let self = this;

//        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
//        } );
    }

    clearQuery() {
        this.domain.queryData = [];
    }

    queryData() {
        let params = {
            "detectionControl": this.domain.queryData.detectionControl,
            "rStatus":          this.domain.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit
        };
        this.dataService.getDetectionControlList( params )
            .then( data => {
                $log.info( 'detectionControlList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.binRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default DetectionControlQueryController;
