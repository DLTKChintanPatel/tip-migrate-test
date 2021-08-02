// LINT_TAG 539961426060EE96980822A182A67AF7EC169ED4965BEF52DA18FC5B4056A1D1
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
    }

    queryData() {
        let params = {
            "failureMode":  this.domain.queryData.failureMode,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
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
