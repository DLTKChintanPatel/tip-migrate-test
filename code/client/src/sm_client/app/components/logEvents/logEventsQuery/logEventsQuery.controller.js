// LINT_TAG 234D470955DE433723A319AA437AA89095818EF93287626C8AA74D83F930B3EB
'use strict';
import $log from 'hlog';
import LogEventsController from '../logEvents.controller';

class LogEventsQueryController extends LogEventsController {
    constructor(logEventsQueryService, dataService, $state, logEventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile) {
        super(logEventsQueryService, dataService, $state, logEventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.logEventsQueryService = logEventsQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = logEventsdomain;
    }

    clearQuery() {
        this.domain.queryData = {};
    }

    queryData() {
        let params = {
            "eventType":    this.domain.queryData.eventType,
            "description":  this.domain.queryData.description,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getEventList( params )
            .then( data => {
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.activeQuery = this.domain.active;
                    this.domain.originalGridData = data.data.eventList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default LogEventsQueryController;
