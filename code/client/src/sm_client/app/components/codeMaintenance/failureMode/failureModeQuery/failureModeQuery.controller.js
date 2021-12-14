// LINT_TAG 9726C5FBDC6F2FCF4FCA7F72D3925B37D7247948D370CB8F3656E85A3D26476A
'use strict';
import $log from 'hlog';
import FailureModeController from '../failureMode.controller';

class FailureModeQueryController extends FailureModeController {
    constructor(failureModeQueryService, dataService, $state, failuremodedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(failureModeQueryService, dataService, $state, failuremodedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.failureModeQueryService = failureModeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = failuremodedomain;
    }

    clearQuery() {
        this.domain.queryData = [];
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        if (this.domain.queryData.failureMode) {
            this.dataService.addMRUEntry('failureModeMRU', this.domain.queryData.failureMode);
        }
        let params = {
            "failureMode":  this.domain.queryData.failureMode,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.dataService.getFailureModeList( params )
            .then( data => {
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.activeQuery = this.domain.active;
                    this.domain.originalGridData = data.data.failureModeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default FailureModeQueryController;
