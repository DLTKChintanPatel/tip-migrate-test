// LINT_TAG 399B2851D1E745F7679A89DD1B9B2F47C0C652D108C00A173E7C326152586728
'use strict';

import $log from 'hlog';
import SfeWorkOrderPriorityController from '../sfeWorkOrderPriority.controller';

class SfeWorkOrderPriorityQueryController extends SfeWorkOrderPriorityController {
    constructor(sfeWorkOrderPriorityQueryService, dataService, $state, sfeWorkOrderPriorityDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("sfeWorkOrderPriorityQuery", sfeWorkOrderPriorityQueryService, dataService, $state, sfeWorkOrderPriorityDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.sfeWorkOrderPriorityQueryService = sfeWorkOrderPriorityQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        let self = this;

        $scope.$on('LANGUAGE_READY', function() {
            self.vari = self.dataService.returnLanguage();
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "active": true
        };
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "priority":     this.domain.queryData.priority,
            "businessUnit": this.userData.businessUnit,
            "RStatus":      this.domain.queryData.active == true ? "A" : "I"
        };
        console.log(params);
        this.sfeWorkOrderPriorityQueryService.getSfeWorkOrderPriorityList(params)
            .then(data => {
                console.log(data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.sfeWorkOrderPriorityList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.sfeworkorderpriority.sfeworkorderprioritylist');
                }
            } );
    }
}

export default SfeWorkOrderPriorityQueryController;