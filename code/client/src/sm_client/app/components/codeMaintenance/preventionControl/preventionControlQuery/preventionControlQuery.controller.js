// LINT_TAG 8CB5C7CA771E7E1F60EA462F84BE45E34A7A5F2E9464CF2FE2918D06327ED8FD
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
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        if (this.domain.queryData.preventionControl) {
            this.dataService.addMRUEntry('preventionControlMRU', this.domain.queryData.preventionControl);
        }
        let params = {
            "preventionControl": this.domain.queryData.preventionControl,
            "rStatus":           this.domain.active == true ? "A" : "I",
            "businessUnit":      this.userData.businessUnit,
            "queryLbu":          this.domain.queryData.usingChildren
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
