// LINT_TAG E306C8E89AE7A2F69B8983D1657EE73F7458D187A966F5EBE7BF93F16DA2AC34
'use strict';
import $log from 'hlog';
import PreventionControlController from '../preventionControl.controller';

class PreventionControlQueryController extends PreventionControlController {
    constructor(preventionControlQueryService, dataService, $state, preventioncontroldomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(preventionControlQueryService, dataService, $state, preventioncontroldomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.preventionControlQueryService = preventionControlQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = preventioncontroldomain;
    }

    clearQuery() {
        this.domain.queryData = [];
    }

    queryData() {
        let params = {
            "preventionControl": this.domain.queryData.preventionControl,
            "rStatus":           this.domain.active == true ? "A" : "I",
            "businessUnit":      this.userData.businessUnit
        };
        this.dataService.getPreventionControlList( params )
            .then( data => {
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.activeQuery = this.domain.active;
                    this.domain.originalGridData = data.data.preventionControlList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default PreventionControlQueryController;
