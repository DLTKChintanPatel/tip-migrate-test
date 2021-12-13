// LINT_TAG 81F84D02DEB16D9C4148D7DA5552B18F90A4D0C4AD73335E48D331D171925837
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
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        if (this.domain.queryData.detectionControl) {
            this.dataService.addMRUEntry('detectionControlMRU', this.domain.queryData.detectionControl);
        }
        let params = {
            "detectionControl": this.domain.queryData.detectionControl,
            "rStatus":          this.domain.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
            "queryLbu":         this.domain.queryData.usingChildren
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
