// LINT_TAG 75AC006FAF9534E7AC9E012E4A2DCCC828CA41C5D335E118932AA53EB4D50DA5
'use strict';
import $log from 'hlog';
import DetectionControlController from '../detectionControl.controller';

class DetectionControlQueryController extends DetectionControlController {
    constructor(detectionControlQueryService, dataService, $state, detectioncontroldomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(detectionControlQueryService, dataService, $state, detectioncontroldomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.detectionControlQueryService = detectionControlQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = detectioncontroldomain;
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
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.activeQuery = this.domain.active;
                    this.domain.originalGridData = data.data.detectionControlList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default DetectionControlQueryController;
